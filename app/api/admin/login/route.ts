import { NextResponse } from 'next/server';
import { signAdminToken } from '@/lib/admin-auth';
import { verifyAdminPassword } from '@/lib/admin-password';
import { adminUserCount, findAdminForLogin, getDb } from '@/lib/db';

export async function POST(req: Request) {
  await getDb();

  if ((await adminUserCount()) === 0) {
    return NextResponse.json(
      { ok: false, error: 'no_admin_configured' },
      { status: 503 },
    );
  }

  let username = '';
  let password = '';
  try {
    const body = (await req.json()) as { username?: string; password?: string };
    username = String(body.username ?? '');
    password = String(body.password ?? '');
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const user = await findAdminForLogin(username);
  if (!user || !verifyAdminPassword(password, user.password_hash)) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const token = await signAdminToken(user.username);
  const res = NextResponse.json({ ok: true });
  res.cookies.set('admin_session', token, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
  return res;
}
