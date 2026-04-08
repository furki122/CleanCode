import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { verifyAdminJwtHs256 } from '@/lib/admin-jwt-edge';

function adminSecretKey(): Uint8Array {
  return new TextEncoder().encode(
    process.env.ADMIN_SECRET ?? 'dev-only-admin-secret-change-in-env-32chars',
  );
}

/** Supplies pathname to the root layout so `<html lang>` matches SSR and client (fixes React #418). */
export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname === '/admin/login/') {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);

  const isAdminLogin = pathname === '/admin/login';
  const isAdminApiLogin = pathname === '/api/admin/login';
  const isAdminArea = pathname.startsWith('/admin') || pathname.startsWith('/api/admin/');

  if (isAdminArea && !isAdminLogin && !isAdminApiLogin) {
    const token = request.cookies.get('admin_session')?.value;
    if (!token) {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
      }
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
    let ok = false;
    try {
      ok = await verifyAdminJwtHs256(token, adminSecretKey());
    } catch {
      ok = false;
    }
    if (!ok) {
      if (pathname.startsWith('/api/')) {
        return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
      }
      const res = NextResponse.redirect(new URL('/admin/login', request.url));
      res.cookies.delete('admin_session');
      return res;
    }
  }

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

/**
 * Nicht matchen: gesamtes `/_next/*` (Webpack, CSS, Flight, HMR …), sonst können im Dev 404 auf
 * `layout.css` / `main-app.js` entstehen. Zusätzlich typische statische Dateien.
 */
export const config = {
  matcher: [
    '/((?!_next/|favicon\\.ico|sitemap\\.xml|robots\\.txt|.*\\.(?:ico|png|jpg|jpeg|svg|webp|gif)$).*)',
  ],
};
