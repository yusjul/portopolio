import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/auth';
import { getProjects, saveProjects } from '@/lib/cms';
import { DEFAULT_PROJECTS } from '@/data/portfolio';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const includeHidden = searchParams.get('all') === '1';

  const projects = await getProjects();
  if (includeHidden) {
    const isAdmin = await isAdminAuthenticated();
    if (!isAdmin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    return NextResponse.json({ projects }, { headers: { 'Cache-Control': 'no-store' } });
  }

  return NextResponse.json(
    { projects: projects.filter((p) => p.visible !== false) },
    {
      headers: {
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': 'https://yusjul.xyz',
      },
    }
  );
}

export async function PUT(request: Request) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ error: 'Sesi admin berakhir. Silakan masuk kembali.' }, { status: 401 });
  }

  try {
    const body = await request.json();

    if (body?.reset === true) {
      const restored = await saveProjects(DEFAULT_PROJECTS);
      revalidatePath('/');
      return NextResponse.json({ projects: restored });
    }

    if (!Array.isArray(body?.projects)) {
      return NextResponse.json({ error: 'Data proyek tidak valid.' }, { status: 400 });
    }

    const saved = await saveProjects(body.projects);
    revalidatePath('/');
    return NextResponse.json({ projects: saved });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal menyimpan data proyek.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
