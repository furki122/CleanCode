import { getSetting, setSetting } from '@/lib/db';
import { siteConfig } from '@/lib/site-config';

const KEY_EMAIL = 'site_contact_email';
const KEY_PHONE = 'site_contact_phone';

export type SiteContact = { email: string; phone: string };

export async function getSiteContact(): Promise<SiteContact> {
  const [e, p] = await Promise.all([getSetting(KEY_EMAIL), getSetting(KEY_PHONE)]);
  return {
    email: (e?.trim() || siteConfig.email).trim(),
    phone: (p?.trim() || '').trim(),
  };
}

/** Minimale Normalisierung für tel:-Links (Leerzeichen, Klammern entfernen). */
export function phoneToTelHref(phone: string): string {
  const raw = phone.trim();
  if (!raw) return '#';
  const compact = raw.replace(/[\s()./-]/g, '');
  if (!/^\+?\d{5,}$/.test(compact)) return '#';
  return `tel:${compact}`;
}

function isValidEmail(email: string): boolean {
  const s = email.trim();
  if (s.length < 4 || s.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export async function saveSiteContact(contact: SiteContact): Promise<void> {
  const email = contact.email.trim();
  const phone = contact.phone.trim();
  if (!isValidEmail(email)) {
    throw new Error('invalid_email');
  }
  if (phone.length > 80) {
    throw new Error('phone_too_long');
  }
  await setSetting(KEY_EMAIL, email);
  await setSetting(KEY_PHONE, phone);
}
