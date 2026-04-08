import { getClientLogos, isSafeClientLogoSrc, saveClientLogos, type ClientLogo } from '@/lib/client-logos-store';

function validateBody(logos: unknown): logos is ClientLogo[] {
  if (!Array.isArray(logos) || logos.length > 36) return false;
  for (const item of logos) {
    if (!item || typeof item !== 'object') return false;
    const o = item as Record<string, unknown>;
    if (typeof o.name !== 'string' || typeof o.src !== 'string') return false;
    const name = o.name.trim();
    if (name.length === 0 || name.length > 120) return false;
    if (!isSafeClientLogoSrc(o.src)) return false;
  }
  return true;
}

export async function GET() {
  try {
    const logos = await getClientLogos();
    return Response.json({ ok: true, logos });
  } catch (e) {
    console.error('GET client-logos', e);
    return Response.json({ ok: false }, { status: 500 });
  }
}

export async function POST(req: Request) {
  let body: { logos?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }
  if (!validateBody(body.logos)) {
    return Response.json({ ok: false, error: 'invalid_logos' }, { status: 400 });
  }
  try {
    await saveClientLogos(body.logos);
    return Response.json({ ok: true });
  } catch (e) {
    console.error('POST client-logos', e);
    return Response.json({ ok: false }, { status: 500 });
  }
}
