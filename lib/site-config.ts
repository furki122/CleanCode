/** Default when env missing or invalid (must be a valid absolute URL origin). */
const FALLBACK_ORIGIN = 'https://cleancode.at';

/**
 * Reads NEXT_PUBLIC_SITE_URL safely: adds https:// if omitted, returns origin only.
 * Avoids crashes from `new URL()` in metadata (e.g. "cleancode.at" or "localhost:3000" without scheme).
 */
export function resolveSiteOrigin(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  if (!raw) return FALLBACK_ORIGIN;
  const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withProto).origin;
  } catch {
    return FALLBACK_ORIGIN;
  }
}

const origin = resolveSiteOrigin();

export const siteConfig = {
  brand: 'CleanCode',
  email: 'kontakt@cleancode.at',
  /** Canonical site origin — from NEXT_PUBLIC_SITE_URL */
  url: origin,
  /** Optional: Calendly / Cal.com meeting URL */
  meetingUrl:
    process.env.NEXT_PUBLIC_MEETING_URL || 'https://calendly.com/dein-account/erstgespraech',
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL || 'https://wa.me/430000000000',
  whatsappLabel: process.env.NEXT_PUBLIC_WHATSAPP_LABEL || '+43 …',
  /** Plausible: set domain only, no cookies (often no banner needed). */
  plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || '',
  /** Google Analytics 4 — triggers cookie banner when set */
  ga4Id: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
  /** Impressum-style org data for JSON-LD (adjust to real address) */
  org: {
    name: 'CleanCode',
    url: origin,
    logo: `${origin}/assets/logos/cleancode-logo.png`,
    email: 'kontakt@cleancode.at',
    addressCountry: 'AT',
  },
} as const;
