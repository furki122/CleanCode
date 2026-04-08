import { createAdminUser, listAdminUsers } from '@/lib/db';

export async function GET() {
  try {
    const users = await listAdminUsers();
    return Response.json({ ok: true, users });
  } catch (e) {
    console.error('listAdminUsers', e);
    return Response.json({ ok: false }, { status: 500 });
  }
}

export async function POST(req: Request) {
  let body: { username?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }
  const username = String(body.username ?? '');
  const password = String(body.password ?? '');

  const result = await createAdminUser(username, password);
  if (!result.ok) {
    const status =
      result.error === 'duplicate'
        ? 409
        : result.error === 'weak_password'
          ? 400
          : result.error === 'invalid_username'
            ? 400
            : 400;
    return Response.json({ ok: false, error: result.error }, { status });
  }
  return Response.json({ ok: true, id: result.id });
}
