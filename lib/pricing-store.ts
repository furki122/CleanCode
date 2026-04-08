import type { HomeMessages, Locale } from '@/lib/messages';
import { getMessages } from '@/lib/messages';
import { getSetting } from '@/lib/db';

const KEYS: Record<Locale, string> = { de: 'pricing_de', en: 'pricing_en' };

export async function getPricingForLocale(locale: Locale): Promise<HomeMessages['pricing']> {
  const defaults = getMessages(locale).pricing;
  const raw = await getSetting(KEYS[locale]);
  if (!raw) return defaults;
  try {
    const parsed = JSON.parse(raw) as Partial<HomeMessages['pricing']>;
    if (!parsed?.tiers || !Array.isArray(parsed.tiers) || parsed.tiers.length === 0) {
      return defaults;
    }
    return {
      ...defaults,
      ...parsed,
      tiers: parsed.tiers as HomeMessages['pricing']['tiers'],
    };
  } catch {
    return defaults;
  }
}
