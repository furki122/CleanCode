import { getSetting, setSetting } from '@/lib/db';

export type ClientLogo = { name: string; src: string };

const KEY = 'client_logos';

const SRC_RE = /^\/assets\/client-logos\/[a-zA-Z0-9._-]+$/;

export function isSafeClientLogoSrc(src: string): boolean {
  return SRC_RE.test(src.trim());
}

function isClientLogo(x: unknown): x is ClientLogo {
  if (!x || typeof x !== 'object') return false;
  const o = x as Record<string, unknown>;
  if (typeof o.name !== 'string' || typeof o.src !== 'string') return false;
  const name = o.name.trim();
  if (name.length === 0 || name.length > 120) return false;
  return isSafeClientLogoSrc(o.src);
}

export function parseClientLogosJson(raw: string): ClientLogo[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isClientLogo);
  } catch {
    return [];
  }
}

export async function getClientLogos(): Promise<ClientLogo[]> {
  const raw = await getSetting(KEY);
  if (!raw) return [];
  return parseClientLogosJson(raw);
}

export async function saveClientLogos(logos: ClientLogo[]): Promise<void> {
  const clean = logos
    .map((l) => ({ name: l.name.trim(), src: l.src.trim() }))
    .filter((l) => l.name && isSafeClientLogoSrc(l.src));
  const limited = clean.slice(0, 36);
  await setSetting(KEY, JSON.stringify(limited));
}
