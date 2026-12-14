import { NextResponse } from 'next/server';
import {
  createSessionToken,
  isAdminAuthenticated,
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_OPTIONS,
  verifyPassword,
} from '@/lib/auth';
import { getProjects } from '@/lib/cms';

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!password || !verifyPassword(password)) {
      return NextResponse.json(
        { error: 'Kata sandi salah.' },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const projects = await getProjects();
    const response = NextResponse.json({ authenticated: true, projects });
    response.cookies.set(SESSION_COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);
    return response;
  } catch {
    return NextResponse.json(
      { error: 'Permintaan tidak valid.' },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(SESSION_COOKIE_NAME, '', {
    ...SESSION_COOKIE_OPTIONS,
    maxAge: 0,
  });
  return response;
}
