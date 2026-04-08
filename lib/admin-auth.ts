import { jwtVerify, SignJWT } from 'jose';
import { cookies } from 'next/headers';

const COOKIE = 'admin_session';

/** Must match the secret used in `middleware.ts` (do not throw — avoids 500 on login if unset). */
export function getAdminSecretKey(): Uint8Array {
  return new TextEncoder().encode(
    process.env.ADMIN_SECRET ?? 'dev-only-admin-secret-change-in-env-32chars',
  );
}

export async function signAdminToken(username: string): Promise<string> {
  return new SignJWT({ role: 'admin', sub: username })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getAdminSecretKey());
}

export async function verifyAdminToken(token: string): Promise<boolean> {
  try {
    await jwtVerify(token, getAdminSecretKey());
    return true;
  } catch {
    return false;
  }
}

export async function isAdminSession(): Promise<boolean> {
  const jar = await cookies();
  const t = jar.get(COOKIE)?.value;
  if (!t) return false;
  return verifyAdminToken(t);
}

export async function setAdminCookie(token: string): Promise<void> {
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}

export async function clearAdminCookie(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export { COOKIE as ADMIN_SESSION_COOKIE };
