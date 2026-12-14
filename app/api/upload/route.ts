import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { uploadThumbnail } from '@/lib/cms';

export async function POST(request: Request) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Berkas gambar tidak ditemukan.' }, { status: 400 });
    }

    const url = await uploadThumbnail(file);
    return NextResponse.json({ url });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gagal mengunggah gambar.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
