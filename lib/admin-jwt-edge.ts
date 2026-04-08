/**
 * HS256 JWT verify for Edge middleware only (no `jose` / Node APIs).
 * Tokens must be created with the same secret as `signAdminToken` in `lib/admin-auth.ts`.
 */

function base64UrlToBytes(s: string): Uint8Array {
  const pad = '='.repeat((4 - (s.length % 4)) % 4);
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + pad;
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export async function verifyAdminJwtHs256(token: string, secret: Uint8Array): Promise<boolean> {
  const secretKey = new Uint8Array(secret);

  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [h, p, sig] = parts;
  if (!h || !p || !sig) return false;

  let headerPayload: Uint8Array;
  try {
    headerPayload = new TextEncoder().encode(`${h}.${p}`);
  } catch {
    return false;
  }

  let payload: { exp?: number };
  try {
    payload = JSON.parse(new TextDecoder().decode(base64UrlToBytes(p))) as { exp?: number };
  } catch {
    return false;
  }

  if (typeof payload.exp === 'number' && payload.exp * 1000 < Date.now()) {
    return false;
  }

  let key: CryptoKey;
  try {
    key = await crypto.subtle.importKey('raw', secretKey, { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  } catch {
    return false;
  }

  let sigBytes: Uint8Array;
  try {
    sigBytes = base64UrlToBytes(sig);
  } catch {
    return false;
  }

  const data = new Uint8Array(headerPayload);
  const signature = new Uint8Array(sigBytes);

  try {
    return await crypto.subtle.verify('HMAC', key, signature, data);
  } catch {
    return false;
  }
}
