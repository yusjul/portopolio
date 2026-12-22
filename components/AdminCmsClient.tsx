"use client";

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  EDITABLE_CATEGORIES,
  type ProjectCategoryValue,
  type ProjectItem,
} from '@/data/portfolio';
import ThemeToggle from './ThemeToggle';
import { AiLearningPanel } from './AiLearningPanel';

interface AdminCmsClientProps {
  initialAuthenticated: boolean;
  initialProjects: ProjectItem[];
}

type StatusFilter = 'all' | 'visible' | 'hidden';

interface EditorDraft {
  isNew: boolean;
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategoryValue;
  summary: string;
  image: string;
  stackText: string;
  featuresText: string;
  visible: boolean;
}

function emptyDraft(): EditorDraft {
  return {
    isNew: true,
    id: '',
    title: '',
    subtitle: '',
    category: 'Sistem & POS',
    summary: '',
    image: '',
    stackText: '',
    featuresText: '',
    visible: true,
  };
}

function projectToDraft(p: ProjectItem): EditorDraft {
  return {
    isNew: false,
    id: p.id,
    title: p.title,
    subtitle: p.subtitle,
    category: p.category,
    summary: p.summary,
    image: p.image,
    stackText: p.stack.join(', '),
    featuresText: p.features.join('\n'),
    visible: p.visible !== false,
  };
}

export function AdminCmsClient({
  initialAuthenticated,
  initialProjects,
}: AdminCmsClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [activeTab, setActiveTab] = useState<'projects' | 'ai'>('projects');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const [draft, setDraft] = useState<EditorDraft | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ProjectItem | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const fetchAllProjects = async () => {
    const res = await fetch('/api/projects?all=1', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      setProjects(Array.isArray(data.projects) ? data.projects : []);
    }
  };

  const persistProjects = async (next: ProjectItem[], successMsg: string) => {
    setSaving(true);
    try {
      const res = await fetch('/api/projects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projects: next }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          setAuthenticated(false);
        }
        notify(data.error || 'Gagal menyimpan perubahan.');
        return false;
      }
      setProjects(data.projects);
      notify(successMsg);
      return true;
    } catch {
      notify('Koneksi terputus saat menyimpan.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Kata sandi salah.');
        return;
      }
      if (Array.isArray(data.projects)) {
        setProjects(data.projects);
      } else {
        await fetchAllProjects();
      }
      setAuthenticated(true);
      setPassword('');
    } catch {
      setAuthError('Gagal terhubung ke server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setProjects([]);
  };

  const handleToggleVisible = async (target: ProjectItem) => {
    const nextVisible = target.visible === false;
    const next = projects.map((p) =>
      p.id === target.id ? { ...p, visible: nextVisible } : p
    );
    await persistProjects(
      next,
      nextVisible ? `"${target.title}" ditampilkan di portofolio.` : `"${target.title}" disembunyikan.`
    );
  };

  const handleMove = async (index: number, delta: -1 | 1) => {
    const targetIdx = index + delta;
    if (targetIdx < 0 || targetIdx >= projects.length) return;
    const next = [...projects];
    const [moved] = next.splice(index, 1);
    next.splice(targetIdx, 0, moved);
    await persistProjects(next, 'Urutan proyek diperbarui.');
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    setDeleteTarget(null);
    const next = projects.filter((p) => p.id !== target.id);
    await persistProjects(next, `"${target.title}" dihapus permanen.`);
  };

  const handleResetDefaults = async () => {
    setConfirmReset(false);
    setSaving(true);
    try {
      const res = await fetch('/api/projects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reset: true }),
      });
      const data = await res.json();
      if (res.ok && Array.isArray(data.projects)) {
        setProjects(data.projects);
        notify('Daftar proyek dikembalikan ke bawaan.');
      } else {
        notify(data.error || 'Gagal mereset proyek.');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !draft) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await fetch('/api/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || 'Gagal mengunggah gambar.');
        return;
      }
      setDraft({ ...draft, image: data.url });
      notify('Tangkapan layar berhasil diunggah.');
    } catch {
      notify('Gagal mengunggah gambar.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSaveDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    const title = draft.title.trim();
    if (!title) {
      notify('Judul proyek wajib diisi.');
      return;
    }

    const slug =
      draft.id.trim() ||
      `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'proyek'}-${Date.now().toString(36)}`;

    const stack = draft.stackText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const features = draft.featuresText
      .split('\n')
      .map((f) => f.trim())
      .filter(Boolean);

    const updatedItem: ProjectItem = {
      id: slug,
      title,
      subtitle: draft.subtitle.trim(),
      category: draft.category,
      summary: draft.summary.trim(),
      image: draft.image.trim() || '/thumbnails/portopolio.webp',
      stack,
      features,
      visible: draft.visible,
    };

    const next = draft.isNew
      ? [updatedItem, ...projects]
      : projects.map((p) => (p.id === draft.id ? updatedItem : p));

    const ok = await persistProjects(
      next,
      draft.isNew ? `"${title}" ditambahkan.` : `"${title}" diperbarui.`
    );
    if (ok) setDraft(null);
  };

  const stats = useMemo(() => {
    const visible = projects.filter((p) => p.visible !== false).length;
    return {
      total: projects.length,
      visible,
      hidden: projects.length - visible,
    };
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter === 'visible' && p.visible === false) return false;
      if (statusFilter === 'hidden' && p.visible !== false) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [projects, statusFilter, query]);

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-paper text-ink flex flex-col">
        <header className="border-b border-rule">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
            <Link
              href="/"
              className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted hover:text-ink transition-colors"
            >
              ← Kembali ke Portofolio
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center p-5">
          <div className="w-full max-w-sm border border-rule bg-sheet p-7 sm:p-8 space-y-6">
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal">
                CMS Admin
              </span>
              <h1 className="font-serif text-3xl font-normal text-ink">
                Kelola Proyek
              </h1>
              <p className="text-xs text-ink-muted leading-relaxed">
                Masuk untuk mengatur proyek mana yang ditampilkan, disembunyikan, diedit, atau dihapus.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-password"
                  className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted"
                >
                  Kata Sandi
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPass ? 'text' : 'password'}
                    required
                    autoFocus
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi admin"
                    className="w-full border border-rule bg-paper px-3.5 py-2.5 pr-10 text-base sm:text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? 'Sembunyikan sandi' : 'Lihat sandi'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink cursor-pointer"
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {authError && (
                <p className="text-xs text-signal font-mono">{authError}</p>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-ink py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-paper hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
              >
                {authLoading ? 'Memeriksa...' : 'Masuk'}
              </button>
            </form>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink pb-20">
      {/* Top CMS Bar */}
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink font-medium">
              CMS Portofolio
            </span>
            <div className="inline-flex border border-rule bg-sheet p-0.5 font-mono text-[11px] uppercase tracking-[0.1em]">
              <button
                type="button"
                onClick={() => setActiveTab('projects')}
                className={`px-2.5 py-1 transition-colors cursor-pointer ${
                  activeTab === 'projects'
                    ? 'bg-ink text-paper'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                Proyek
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ai')}
                className={`px-2.5 py-1 transition-colors cursor-pointer ${
                  activeTab === 'ai'
                    ? 'bg-ink text-paper'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                AI Learning
              </button>
            </div>
            {saving && (
              <span className="font-mono text-[10px] uppercase tracking-wider text-signal">
                Menyimpan...
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary hover:text-ink transition-colors"
            >
              <span>Lihat Situs</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-signal transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 sm:px-8 pt-8 space-y-8">
        {activeTab === 'ai' ? (
          <AiLearningPanel />
        ) : (
          <>
        {/* Header + Primary Actions */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 border-b border-rule pb-6">
          <div className="space-y-1.5">
            <h1 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
              Atur Daftar Proyek
            </h1>
            <p className="font-mono text-xs text-ink-muted">
              Total {stats.total} · Ditampilkan {stats.visible} · Disembunyikan {stats.hidden}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDraft(emptyDraft())}
              className="inline-flex items-center gap-1.5 bg-ink px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-paper hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Proyek</span>
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 border border-rule bg-sheet px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-secondary hover:border-rule-strong hover:text-ink transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Bawaan</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 font-mono text-xs">
            {(
              [
                ['all', `Semua (${stats.total})`],
                ['visible', `Ditampilkan (${stats.visible})`],
                ['hidden', `Disembunyikan (${stats.hidden})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setStatusFilter(key)}
                className={`pb-1 border-b transition-colors cursor-pointer ${
                  statusFilter === key
                    ? 'border-signal text-signal font-medium'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul, kategori, teknologi..."
            className="w-full sm:w-72 border border-rule bg-sheet px-3 py-1.5 text-base sm:text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
          />
        </div>

        {/* Project Rows */}
        {filtered.length === 0 ? (
          <div className="border border-dashed border-rule py-14 text-center text-sm text-ink-muted">
            Tidak ada proyek yang cocok.
          </div>
        ) : (
          <div className="divide-y divide-rule border-t border-b border-rule">
            {filtered.map((project) => {
              const realIndex = projects.findIndex((p) => p.id === project.id);
              const isVisible = project.visible !== false;

              return (
                <div
                  key={project.id}
                  className={`py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-opacity ${
                    isVisible ? '' : 'opacity-55'
                  }`}
                >
                  {/* Thumbnail + Info */}
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <span className="hidden sm:inline-block w-6 font-mono text-xs text-ink-muted shrink-0">
                      {String(realIndex + 1).padStart(2, '0')}
                    </span>

                    <div className="w-28 sm:w-32 shrink-0 aspect-[16/10] border border-rule bg-mat overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-serif text-lg sm:text-xl text-ink leading-tight">
                          {project.title}
                        </h2>
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border ${
                            isVisible
                              ? 'border-rule text-ink-secondary bg-sheet'
                              : 'border-signal/40 text-signal bg-signal/5'
                          }`}
                        >
                          {isVisible ? 'Tampil' : 'Disembunyikan'}
                        </span>
                      </div>
                      <p className="font-mono text-[11px] text-ink-muted truncate">
                        {project.category} · {project.subtitle || 'Tanpa subjudul'} ·{' '}
                        {project.features.length} fitur
                      </p>
                    </div>
                  </div>

                  {/* Action Controls */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {/* Reorder */}
                    <div className="inline-flex border border-rule bg-sheet">
                      <button
                        type="button"
                        disabled={saving || realIndex <= 0}
                        onClick={() => handleMove(realIndex, -1)}
                        aria-label="Naikkan urutan"
                        title="Naikkan urutan"
                        className="p-2 text-ink-secondary hover:text-ink disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={saving || realIndex >= projects.length - 1}
                        onClick={() => handleMove(realIndex, 1)}
                        aria-label="Turunkan urutan"
                        title="Turunkan urutan"
                        className="border-l border-rule p-2 text-ink-secondary hover:text-ink disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Show / Hide Toggle */}
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => handleToggleVisible(project)}
                      className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                        isVisible
                          ? 'border-rule bg-sheet text-ink-secondary hover:border-ink hover:text-ink'
                          : 'border-ink bg-ink text-paper hover:opacity-90'
                      }`}
                    >
                      {isVisible ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Sembunyikan</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Tampilkan</span>
                        </>
                      )}
                    </button>

                    {/* Edit */}
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => setDraft(projectToDraft(project))}
                      className="inline-flex items-center gap-1.5 border border-rule bg-sheet px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-secondary hover:border-ink hover:text-ink transition-colors cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </button>

                    {/* Delete */}
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => setDeleteTarget(project)}
                      className="inline-flex items-center gap-1.5 border border-rule bg-sheet px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted hover:border-signal hover:text-signal transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
          </>
        )}
      </main>

      {/* Edit / Add Modal */}
      {draft && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        >
          <div
            onClick={() => setDraft(null)}
            className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-rule-strong bg-sheet shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-rule bg-sheet px-6 py-4">
              <h2 className="font-serif text-2xl text-ink">
                {draft.isNew ? 'Tambah Proyek Baru' : `Edit — ${draft.title}`}
              </h2>
              <button
                type="button"
                onClick={() => setDraft(null)}
                aria-label="Tutup"
                className="flex h-8 w-8 items-center justify-center border border-rule text-ink-secondary hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveDraft} className="p-6 space-y-5">
              {/* Screenshot Upload / Preview */}
              <div className="space-y-2">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Tangkapan Layar
                </label>
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <div className="w-full sm:w-48 shrink-0 aspect-[16/10] border border-rule bg-mat overflow-hidden">
                    {draft.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={draft.image}
                        alt="Pratinjau"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center font-mono text-[10px] text-ink-muted">
                        Belum ada gambar
                      </div>
                    )}
                  </div>
                  <div className="flex-1 w-full space-y-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={uploading}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 border border-rule bg-paper px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-ink hover:border-ink transition-colors cursor-pointer"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{uploading ? 'Mengunggah...' : 'Unggah Gambar'}</span>
                    </button>
                    <input
                      type="text"
                      value={draft.image}
                      onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                      placeholder="/thumbnails/nama-file.webp atau URL https://..."
                      className="w-full border border-rule bg-paper px-3 py-2 font-mono text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Judul Proyek *
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    className="w-full border border-rule bg-paper px-3 py-2 text-base sm:text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Subjudul Singkat
                  </label>
                  <input
                    type="text"
                    value={draft.subtitle}
                    onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                    placeholder="mis. POS & Inventaris FEFO"
                    className="w-full border border-rule bg-paper px-3 py-2 text-base sm:text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Kategori
                  </label>
                  <select
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({ ...draft, category: e.target.value as ProjectCategoryValue })
                    }
                    className="w-full border border-rule bg-paper px-3 py-2 text-base sm:text-sm text-ink focus:border-ink focus:outline-none"
                  >
                    {EDITABLE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2.5 text-sm text-ink cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={draft.visible}
                      onChange={(e) => setDraft({ ...draft, visible: e.target.checked })}
                      className="h-4 w-4 accent-signal"
                    />
                    <span>Tampilkan di halaman portofolio</span>
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Ringkasan (1 Kalimat)
                </label>
                <textarea
                  rows={2}
                  value={draft.summary}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                  className="w-full border border-rule bg-paper px-3 py-2 text-base sm:text-sm text-ink focus:border-ink focus:outline-none resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Teknologi (pisahkan dengan koma)
                </label>
                <input
                  type="text"
                  value={draft.stackText}
                  onChange={(e) => setDraft({ ...draft, stackText: e.target.value })}
                  placeholder="PHP 8 (MVC), MySQL, Bootstrap 5, JavaScript"
                  className="w-full border border-rule bg-paper px-3 py-2 font-mono text-xs text-ink focus:border-ink focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                  Penerapan Fitur (1 fitur per baris)
                </label>
                <textarea
                  rows={5}
                  value={draft.featuresText}
                  onChange={(e) => setDraft({ ...draft, featuresText: e.target.value })}
                  placeholder="Tulis 1 fitur per baris..."
                  className="w-full border border-rule bg-paper px-3 py-2 text-base sm:text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-rule pt-4">
                <button
                  type="button"
                  onClick={() => setDraft(null)}
                  className="border border-rule px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink-secondary hover:text-ink cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="bg-ink px-5 py-2 font-mono text-xs uppercase tracking-wider text-paper hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                  {saving ? 'Menyimpan...' : 'Simpan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Custom Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[210] flex items-center justify-center p-4"
        >
          <div
            onClick={() => setDeleteTarget(null)}
            className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-sm border border-rule-strong bg-sheet p-6 space-y-5 shadow-2xl">
            <div className="space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal">
                Konfirmasi Hapus
              </span>
              <h3 className="font-serif text-2xl text-ink">
                Hapus {deleteTarget.title}?
              </h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Proyek akan dihapus permanen dari daftar. Jika hanya ingin menyembunyikan sementara, gunakan tombol <strong>Sembunyikan</strong>.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="border border-rule px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-ink-secondary hover:text-ink cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="bg-lime px-4 py-2 font-mono text-xs uppercase tracking-wider text-black hover:opacity-90 cursor-pointer"
              >
                Hapus Permanen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Reset Confirmation Modal */}
      {confirmReset && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[210] flex items-center justify-center p-4"
        >
          <div
            onClick={() => setConfirmReset(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-sm border border-rule-strong bg-sheet p-6 space-y-5 shadow-2xl">
            <div className="space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal">
                Reset Daftar
              </span>
              <h3 className="font-serif text-2xl text-ink">
                Kembalikan 17 proyek bawaan?
              </h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Seluruh urutan, status sembunyi, editan, dan penghapusan akan dikembalikan ke daftar awal.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="border border-rule px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-ink-secondary hover:text-ink cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleResetDefaults}
                className="bg-ink px-4 py-2 font-mono text-xs uppercase tracking-wider text-paper hover:opacity-90 cursor-pointer"
              >
                Ya, Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[250] flex items-center gap-2 border border-rule-strong bg-ink px-4 py-2.5 font-mono text-xs text-paper shadow-lg">
          <Check className="h-3.5 w-3.5 text-signal" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default AdminCmsClient;
