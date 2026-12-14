import fs from 'node:fs/promises';
import path from 'node:path';
import { get, put } from '@vercel/blob';
import {
  DEFAULT_PROJECTS,
  EDITABLE_CATEGORIES,
  type ProjectCategoryValue,
  type ProjectItem,
} from '@/data/portfolio';

const BLOB_PATH = 'cms/projects.json';
const LOCAL_JSON_PATH = path.join(process.cwd(), 'data', 'projects.json');

function hasVercelBlob(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function sanitizeImageUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '/thumbnails/portopolio.webp';
  if (trimmed.startsWith('/thumbnails/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return trimmed;
    }
  } catch {
    // fallback below
  }
  return '/thumbnails/portopolio.webp';
}

export function normalizeProjects(raw: unknown): ProjectItem[] {
  if (!Array.isArray(raw)) return DEFAULT_PROJECTS;

  const validCategories = new Set<ProjectCategoryValue>(EDITABLE_CATEGORIES);
  const cleaned: ProjectItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const title = typeof obj.title === 'string' ? obj.title.trim() : '';
    if (!title) continue;

    const idRaw = typeof obj.id === 'string' && obj.id.trim()
      ? obj.id.trim()
      : title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `project-${cleaned.length + 1}`;

    const categoryRaw = typeof obj.category === 'string' ? obj.category : 'Sistem & POS';
    const category: ProjectCategoryValue = validCategories.has(categoryRaw as ProjectCategoryValue)
      ? (categoryRaw as ProjectCategoryValue)
      : 'Sistem & POS';

    const stack = Array.isArray(obj.stack)
      ? obj.stack.map((s) => String(s).trim()).filter(Boolean)
      : [];

    const features = Array.isArray(obj.features)
      ? obj.features.map((f) => String(f).trim()).filter(Boolean)
      : [];

    cleaned.push({
      id: idRaw,
      title,
      subtitle: typeof obj.subtitle === 'string' ? obj.subtitle.trim() : '',
      category,
      summary: typeof obj.summary === 'string' ? obj.summary.trim() : '',
      image: sanitizeImageUrl(typeof obj.image === 'string' ? obj.image : ''),
      stack,
      features,
      visible: obj.visible !== false,
    });
  }

  return cleaned;
}

export async function getProjects(): Promise<ProjectItem[]> {
  if (hasVercelBlob()) {
    try {
      const result = await get(BLOB_PATH, {
        access: 'public',
        useCache: false,
      });
      if (result && result.statusCode === 200 && result.stream) {
        const text = await new Response(result.stream).text();
        const parsed = JSON.parse(text);
        return normalizeProjects(parsed);
      }
    } catch {
      // Blob not yet created or transient error — fall back to defaults
    }
    return DEFAULT_PROJECTS;
  }

  // Local development fallback: read data/projects.json if present
  try {
    const raw = await fs.readFile(LOCAL_JSON_PATH, 'utf8');
    return normalizeProjects(JSON.parse(raw));
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function saveProjects(projects: ProjectItem[]): Promise<ProjectItem[]> {
  const normalized = normalizeProjects(projects);
  const payload = JSON.stringify(normalized, null, 2);

  if (hasVercelBlob()) {
    await put(BLOB_PATH, payload, {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 0,
    });
    return normalized;
  }

  await fs.mkdir(path.dirname(LOCAL_JSON_PATH), { recursive: true });
  await fs.writeFile(LOCAL_JSON_PATH, payload, 'utf8');
  return normalized;
}

export async function uploadThumbnail(file: File): Promise<string> {
  const allowedTypes = new Set(['image/png', 'image/jpeg', 'image/webp']);
  if (!allowedTypes.has(file.type)) {
    throw new Error('Format gambar harus PNG, JPG, atau WebP.');
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Ukuran gambar maksimal 5 MB.');
  }

  const extMap: Record<string, string> = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/webp': 'webp',
  };
  const ext = extMap[file.type] || 'webp';
  const base = file.name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'screenshot';
  const fileName = `${base}-${Date.now()}.${ext}`;

  if (hasVercelBlob()) {
    const blob = await put(`thumbnails/${fileName}`, file, {
      access: 'public',
      addRandomSuffix: false,
      contentType: file.type,
    });
    return blob.url;
  }

  const targetDir = path.join(process.cwd(), 'public', 'thumbnails');
  await fs.mkdir(targetDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(targetDir, fileName), buffer);
  return `/thumbnails/${fileName}`;
}
