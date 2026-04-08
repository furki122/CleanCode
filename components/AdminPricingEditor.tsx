'use client';

import { useCallback, useEffect, useState } from 'react';
import type { HomeMessages } from '@/lib/messages';
import type { Locale } from '@/lib/messages';

/** Fest 3 Pakete — passt zur Standard-Website, weniger Klicks. */
const TIER_SLOTS = 3;

type TierEdit = {
  name: string;
  price: string;
  note: string;
  bulletsText: string;
};

function bulletsFromText(t: string): string[] {
  return t
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
}

function bulletsToText(bullets: string[]): string {
  return bullets.join('\n');
}

function emptyTier(): TierEdit {
  return { name: '', price: '', note: '', bulletsText: '' };
}

function normalizeTiersFromApi(tiers: HomeMessages['pricing']['tiers']): TierEdit[] {
  const out: TierEdit[] = [];
  for (let i = 0; i < TIER_SLOTS; i++) {
    const t = tiers[i];
    if (t) {
      out.push({
        name: t.name,
        price: t.price,
        note: t.note,
        bulletsText: bulletsToText(t.bullets),
      });
    } else {
      out.push(emptyTier());
    }
  }
  return out;
}

function highlightedIndexFromTiers(tiers: HomeMessages['pricing']['tiers']): number {
  const i = tiers.findIndex((t) => t.highlighted);
  return i >= 0 && i < TIER_SLOTS ? i : -1;
}

export function AdminPricingEditor() {
  const [locale, setLocale] = useState<Locale>('de');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [footnote, setFootnote] = useState('');
  const [cta, setCta] = useState('');
  const [tiers, setTiers] = useState<TierEdit[]>(() => [emptyTier(), emptyTier(), emptyTier()]);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async (loc: Locale) => {
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/pricing?locale=${loc}`);
      const data = (await res.json()) as { ok?: boolean; pricing?: HomeMessages['pricing'] };
      if (!res.ok || !data.pricing) {
        setMsg({ type: 'err', text: 'Laden fehlgeschlagen.' });
        return;
      }
      const p = data.pricing;
      setTitle(p.title);
      setSubtitle(p.subtitle);
      setFootnote(p.footnote);
      setCta(p.cta);
      setTiers(normalizeTiersFromApi(p.tiers));
      setHighlightIdx(highlightedIndexFromTiers(p.tiers));
    } catch {
      setMsg({ type: 'err', text: 'Netzwerkfehler.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(locale);
  }, [locale, load]);

  function updateTier(i: number, patch: Partial<TierEdit>) {
    setTiers((prev) => prev.map((t, j) => (j === i ? { ...t, ...patch } : t)));
  }

  function buildPricing(): HomeMessages['pricing'] {
    return {
      title: title.trim(),
      subtitle: subtitle.trim(),
      footnote: footnote.trim(),
      cta: cta.trim(),
      tiers: tiers.map((t, i) => {
        const tier: HomeMessages['pricing']['tiers'][number] = {
          name: t.name.trim(),
          price: t.price.trim(),
          note: t.note.trim() || ' ',
          bullets: bulletsFromText(t.bulletsText),
        };
        if (highlightIdx === i) tier.highlighted = true;
        return tier;
      }),
    };
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    const pricing = buildPricing();
    for (const t of pricing.tiers) {
      if (!t.name.trim() || !t.price.trim()) {
        setMsg({ type: 'err', text: 'Jedes Paket braucht mindestens Namen und Preis.' });
        return;
      }
    }

    setSaving(true);
    try {
      const res = await fetch('/api/admin/pricing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale, pricing }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setMsg({ type: 'err', text: data.error ?? 'Speichern fehlgeschlagen.' });
        return;
      }
      setMsg({ type: 'ok', text: 'Gespeichert.' });
    } catch {
      setMsg({ type: 'err', text: 'Netzwerkfehler.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="adminPage">
      <header className="adminPage__header">
        <h1 className="adminPage__title">Preise</h1>
        <p className="adminPage__lead">
          Sprache oben wählen. Immer genau drei Pakete (wie auf der Startseite). Zum Schluss Speichern.
        </p>
      </header>

      <div className="adminCard adminCard--pricing">
        <div className="adminPricing__tabs" role="tablist" aria-label="Sprache">
          <button type="button" data-active={locale === 'de'} onClick={() => setLocale('de')}>
            Deutsch
          </button>
          <button type="button" data-active={locale === 'en'} onClick={() => setLocale('en')}>
            English
          </button>
        </div>

        {loading ? (
          <p className="adminPricing__loading">Lade…</p>
        ) : (
          <form className="adminPricingSimple" onSubmit={save}>
            <div className="adminPricingSimple__block">
              <label className="adminPricingSimple__label" htmlFor="pr-title">
                Überschrift
              </label>
              <input
                id="pr-title"
                className="adminPricing__input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <label className="adminPricingSimple__label" htmlFor="pr-sub">
                Text darunter
              </label>
              <input
                id="pr-sub"
                className="adminPricing__input"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                required
              />

              <label className="adminPricingSimple__label" htmlFor="pr-foot">
                Hinweis unten (klein)
              </label>
              <input
                id="pr-foot"
                className="adminPricing__input"
                value={footnote}
                onChange={(e) => setFootnote(e.target.value)}
                required
              />

              <label className="adminPricingSimple__label" htmlFor="pr-cta">
                Button-Text
              </label>
              <input
                id="pr-cta"
                className="adminPricing__input"
                value={cta}
                onChange={(e) => setCta(e.target.value)}
                required
              />
            </div>

            <p className="adminPricingSimple__divider">Die drei Pakete</p>

            <div className="adminPricingSimple__highlight" role="radiogroup" aria-label="Hervorgehobenes Paket">
              <span className="adminPricingSimple__highlightLabel">Hervorheben (optional)</span>
              <label className="adminPricingSimple__radio">
                <input
                  type="radio"
                  name="hl"
                  checked={highlightIdx === -1}
                  onChange={() => setHighlightIdx(-1)}
                />
                Keins
              </label>
              {[0, 1, 2].map((i) => (
                <label key={i} className="adminPricingSimple__radio">
                  <input
                    type="radio"
                    name="hl"
                    checked={highlightIdx === i}
                    onChange={() => setHighlightIdx(i)}
                  />
                  Paket {i + 1}
                </label>
              ))}
            </div>

            {tiers.map((t, i) => (
              <div key={i} className="adminPricingSimple__tier">
                <h3 className="adminPricingSimple__tierTitle">Paket {i + 1}</h3>
                <div className="adminPricingSimple__grid2">
                  <div>
                    <label className="adminPricingSimple__label" htmlFor={`t${i}-name`}>
                      Name
                    </label>
                    <input
                      id={`t${i}-name`}
                      className="adminPricing__input"
                      value={t.name}
                      onChange={(e) => updateTier(i, { name: e.target.value })}
                      placeholder="z. B. Business-Webseite"
                      required
                    />
                  </div>
                  <div>
                    <label className="adminPricingSimple__label" htmlFor={`t${i}-price`}>
                      Preis
                    </label>
                    <input
                      id={`t${i}-price`}
                      className="adminPricing__input"
                      value={t.price}
                      onChange={(e) => updateTier(i, { price: e.target.value })}
                      placeholder="z. B. ab 2.900 €"
                      required
                    />
                  </div>
                </div>
                <label className="adminPricingSimple__label" htmlFor={`t${i}-note`}>
                  Kurzbeschreibung (eine Zeile)
                </label>
                <input
                  id={`t${i}-note`}
                  className="adminPricing__input"
                  value={t.note}
                  onChange={(e) => updateTier(i, { note: e.target.value })}
                />
                <label className="adminPricingSimple__label" htmlFor={`t${i}-bul`}>
                  Listenpunkte — jede Zeile ein Punkt (optional)
                </label>
                <textarea
                  id={`t${i}-bul`}
                  className="adminPricing__textarea adminPricing__textarea--simpleBullets"
                  value={t.bulletsText}
                  onChange={(e) => updateTier(i, { bulletsText: e.target.value })}
                  rows={3}
                  spellCheck={false}
                />
              </div>
            ))}

            <div className="adminPricing__actions">
              <button className="adminPricing__btnPrimary" type="submit" disabled={saving}>
                {saving ? 'Speichern…' : 'Speichern'}
              </button>
              <button className="adminPricing__btnGhost" type="button" disabled={loading} onClick={() => load(locale)}>
                Zurücksetzen
              </button>
              {msg ? (
                <span
                  className={
                    msg.type === 'ok' ? 'adminPricing__msg adminPricing__msg--ok' : 'adminPricing__msg adminPricing__msg--err'
                  }
                >
                  {msg.text}
                </span>
              ) : null}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
