import { getSiteContact, saveSiteContact } from '@/lib/site-contact';

export async function GET() {
  try {
    const contact = await getSiteContact();
    return Response.json({ ok: true, contact });
  } catch (e) {
    console.error('GET site-contact', e);
    return Response.json({ ok: false }, { status: 500 });
  }
}

export async function POST(req: Request) {
  let body: { email?: string; phone?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }
  const email = String(body.email ?? '');
  const phone = String(body.phone ?? '');
  try {
    await saveSiteContact({ email, phone });
    return Response.json({ ok: true });
  } catch (e) {
    const msg = e instanceof Error ? e.message : '';
    if (msg === 'invalid_email') {
      return Response.json({ ok: false, error: 'invalid_email' }, { status: 400 });
    }
    if (msg === 'phone_too_long') {
      return Response.json({ ok: false, error: 'phone_too_long' }, { status: 400 });
    }
    console.error('POST site-contact', e);
    return Response.json({ ok: false }, { status: 500 });
  }
}
