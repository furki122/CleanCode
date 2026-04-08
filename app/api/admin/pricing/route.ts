import type { HomeMessages, Locale } from '@/lib/messages';
import { getPricingForLocale } from '@/lib/pricing-store';
import { setSetting } from '@/lib/db';

const KEYS: Record<Locale, string> = { de: 'pricing_de', en: 'pricing_en' };

function isLocale(x: string): x is Locale {
  return x === 'de' || x === 'en';
}

function isPricingTier(x: unknown): x is HomeMessages['pricing']['tiers'][number] {
  if (!x || typeof x !== 'object') return false;
  const o = x as Record<string, unknown>;
  return (
    typeof o.name === 'string' &&
    typeof o.price === 'string' &&
    typeof o.note === 'string' &&
    Array.isArray(o.bullets) &&
    o.bullets.every((b) => typeof b === 'string') &&
    (o.highlighted === undefined || typeof o.highlighted === 'boolean')
  );
}

function validatePricing(p: unknown): p is HomeMessages['pricing'] {
  if (!p || typeof p !== 'object') return false;
  const o = p as Record<string, unknown>;
  if (typeof o.title !== 'string' || typeof o.subtitle !== 'string') return false;
  if (typeof o.footnote !== 'string' || typeof o.cta !== 'string') return false;
  if (!Array.isArray(o.tiers) || o.tiers.length === 0) return false;
  return o.tiers.every(isPricingTier);
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const loc = searchParams.get('locale') ?? 'de';
  if (!isLocale(loc)) {
    return Response.json({ ok: false, error: 'Invalid locale' }, { status: 400 });
  }
  const pricing = await getPricingForLocale(loc);
  return Response.json({ ok: true, pricing });
}

export async function POST(req: Request) {
  let body: { locale?: string; pricing?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }
  const loc = body.locale ?? '';
  if (!isLocale(loc)) {
    return Response.json({ ok: false, error: 'Invalid locale' }, { status: 400 });
  }
  const pricing = body.pricing;
  if (!validatePricing(pricing)) {
    return Response.json({ ok: false, error: 'Invalid pricing shape' }, { status: 400 });
  }
  await setSetting(KEYS[loc], JSON.stringify(pricing));
  return Response.json({ ok: true });
}
