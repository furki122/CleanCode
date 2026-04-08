'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { ClientLogo } from '@/lib/client-logos-store';

export function AdminClientsPanel({
  initialLogos,
  dbError,
}: {
  initialLogos: ClientLogo[];
  dbError: string | null;
}) {
  const router = useRouter();
  const [logos, setLogos] = useState<ClientLogo[]>(initialLogos);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadIdx, setUploadIdx] = useState<number | null>(null);

  useEffect(() => {
    setLogos(initialLogos);
  }, [initialLogos]);

  function addRow() {
    if (logos.length >= 36) return;
    setLogos((prev) => [...prev, { name: '', src: '' }]);
  }

  function removeRow(i: number) {
    setLogos((prev) => prev.filter((_, j) => j !== i));
  }

  function updateRow(i: number, patch: Partial<ClientLogo>) {
    setLogos((prev) => prev.map((row, j) => (j === i ? { ...row, ...patch } : row)));
  }

  async function uploadAtIndex(i: number, file: File | null) {
    if (!file) return;
    setUploadIdx(i);
    setMsg(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/client-logos/upload', { method: 'POST', body: fd });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; url?: string; error?: string };
      if (!res.ok || !data.ok || !data.url) {
        setMsg({ type: 'err', text: 'Upload fehlgeschlagen (Format oder Größe).' });
        return;
      }
      updateRow(i, { src: data.url });
    } catch {
      setMsg({ type: 'err', text: 'Netzwerkfehler beim Upload.' });
    } finally {
      setUploadIdx(null);
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    const missing = logos.some((l) => l.name.trim() && !l.src.trim());
    if (missing) {
      setMsg({ type: 'err', text: 'Jeder Eintrag mit Firmenname braucht ein Bild (hochladen oder Pfad).' });
      return;
    }
    const toSave = logos.filter((l) => l.name.trim() && l.src.trim());
    setSaving(true);
    try {
      const res = await fetch('/api/admin/client-logos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ logos: toSave }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setMsg({ type: 'err', text: 'Speichern fehlgeschlagen. Pfade nur unter /assets/client-logos/ erlaubt.' });
        return;
      }
      setMsg({ type: 'ok', text: 'Gespeichert. Startseite neu laden zum Prüfen.' });
      router.refresh();
    } catch {
      setMsg({ type: 'err', text: 'Netzwerkfehler.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="adminCard adminClients" onSubmit={save}>
      <div className="adminClients__toolbar">
        <button type="button" className="adminPricing__btnGhost" disabled={!!dbError || logos.length >= 36} onClick={addRow}>
          + Eintrag
        </button>
        <span className="adminToolbar__meta">{logos.length} / 36</span>
      </div>

      <div className="adminClients__list">
        {logos.length === 0 ? (
          <p className="adminClients__empty">Noch keine Logos — „+ Eintrag“, Bild hochladen, Firmenname eintragen, speichern.</p>
        ) : (
          logos.map((row, i) => (
            <div key={i} className="adminClients__row">
              <div className="adminClients__preview">
                {row.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={row.src} alt="" className="adminClients__thumb" />
                ) : (
                  <span className="adminClients__thumb adminClients__thumb--empty">Kein Bild</span>
                )}
              </div>
              <div className="adminClients__fields">
                <label className="adminClients__label">
                  Firmenname
                  <input
                    className="adminPricing__input"
                    value={row.name}
                    onChange={(e) => updateRow(i, { name: e.target.value })}
                    placeholder="z. B. Muster GmbH"
                  />
                </label>
                <label className="adminClients__label">
                  Bild-Pfad (nach Upload automatisch)
                  <input
                    className="adminPricing__input"
                    value={row.src}
                    onChange={(e) => updateRow(i, { src: e.target.value })}
                    placeholder="/assets/client-logos/....png"
                    spellCheck={false}
                  />
                </label>
                <div className="adminClients__fileRow">
                  <label className="adminClients__fileLabel">
                    Datei
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      className="adminClients__file"
                      disabled={uploadIdx !== null || !!dbError}
                      onChange={(e) => {
                        const f = e.target.files?.[0] ?? null;
                        e.target.value = '';
                        void uploadAtIndex(i, f);
                      }}
                    />
                  </label>
                  {uploadIdx === i ? <span className="adminClients__uploading">Lade hoch…</span> : null}
                </div>
              </div>
              <button
                type="button"
                className="adminIconBtn"
                title="Zeile entfernen"
                aria-label="Eintrag entfernen"
                disabled={!!dbError}
                onClick={() => removeRow(i)}
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>

      <div className="adminPricing__actions">
        <button className="adminPricing__btnPrimary" type="submit" disabled={saving || !!dbError}>
          {saving ? 'Speichern…' : 'Auf Website speichern'}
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
  );
}
