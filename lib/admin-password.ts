import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';

/** Normalisierter Login-Name: nur Kleinbuchstaben, Ziffern, Unterstrich, Länge 3–32. */
export function normalizeAdminUsername(raw: string): string | null {
  const u = raw.trim().toLowerCase();
  if (!/^[a-z0-9_]{3,32}$/.test(u)) return null;
  return u;
}

export function hashAdminPassword(plain: string): string {
  const salt = randomBytes(16);
  const hash = scryptSync(plain, salt, 64);
  return `${salt.toString('base64')}:${hash.toString('base64')}`;
}

export function verifyAdminPassword(plain: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  let salt: Buffer;
  let expected: Buffer;
  try {
    salt = Buffer.from(parts[0], 'base64');
    expected = Buffer.from(parts[1], 'base64');
  } catch {
    return false;
  }
  try {
    const hash = scryptSync(plain, salt, 64);
    if (hash.length !== expected.length) return false;
    return timingSafeEqual(hash, expected);
  } catch {
    return false;
  }
}
