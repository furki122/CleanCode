'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import type { SubmissionRow } from '@/lib/db';

function rowOpensModal(e: React.MouseEvent, r: SubmissionRow, open: (row: SubmissionRow) => void) {
  const el = e.target as HTMLElement;
  if (el.closest('.adminTable__actions')) return;
  if (el.closest('a[href^="mailto:"]')) return;
  open(r);
}

export function AdminContactsTable({ rows, dbError }: { rows: SubmissionRow[]; dbError: string | null }) {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [busyId, setBusyId] = useState<number | null>(null);
  const [detail, setDetail] = useState<SubmissionRow | null>(null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return rows;
    return rows.filter((r) => {
      const hay = [r.name, r.email, r.service, r.message, r.locale].join(' ').toLowerCase();
      return hay.includes(needle);
    });
  }, [rows, q]);

  async function removeRow(id: number, e?: React.MouseEvent) {
    e?.stopPropagation();
    if (!window.confirm('Diese Anfrage wirklich löschen?')) return;
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/submissions/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setDetail((d) => (d?.id === id ? null : d));
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  }

  async function setDone(id: number, done: boolean, e?: React.MouseEvent) {
    e?.stopPropagation();
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/submissions/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ done }),
      });
      if (res.ok) {
        setDetail((d) => (d?.id === id ? { ...d, done } : d));
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  }

  useEffect(() => {
    if (!detail) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setDetail(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [detail]);

  const modalRow = useMemo(() => {
    if (!detail) return null;
    return rows.find((x) => x.id === detail.id) ?? detail;
  }, [detail, rows]);

  return (
    <>
      {!dbError && rows.length > 0 ? (
        <div className="adminToolbar">
          <label className="adminToolbar__searchLabel" htmlFor="contact-filter">
            Suche
          </label>
          <input
            id="contact-filter"
            className="adminToolbar__search"
            type="search"
            placeholder="Name, E-Mail, Thema, Nachricht …"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoComplete="off"
          />
          <a className="adminToolbar__btn" href="/api/admin/export/contacts">
            CSV exportieren
          </a>
          <span className="adminToolbar__meta">
            {filtered.length} von {rows.length}
          </span>
          <span className="adminToolbar__meta adminToolbar__meta--note">Zeile anklicken für Details und Nachricht</span>
        </div>
      ) : null}

      <div className="adminCard adminCard--table">
        <div className="adminTable-wrap">
          <table className="adminTable">
            <thead>
              <tr>
                <th>Datum</th>
                <th>Name</th>
                <th>E-Mail</th>
                <th>Thema</th>
                <th>Locale</th>
                <th className="adminTable__colAct" aria-label="Aktionen" />
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="adminTable__empty">
                    {dbError
                      ? 'Keine Daten — siehe Fehler oben.'
                      : 'Noch keine Einträge — sobald jemand das Formular absendet, erscheint die Zeile hier.'}
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="adminTable__empty">
                    Keine Treffer für diese Suche.{' '}
                    <button type="button" className="adminToolbar__linkBtn" onClick={() => setQ('')}>
                      Filter zurücksetzen
                    </button>
                  </td>
                </tr>
              ) : (
                filtered.map((r) => {
                  const busy = busyId === r.id;
                  const rowClass = [
                    'adminTable__row--clickable',
                    r.done ? 'adminTable__row--done' : '',
                  ]
                    .filter(Boolean)
                    .join(' ');
                  return (
                    <tr
                      key={r.id}
                      className={rowClass}
                      title="Klicken für Details"
                      onClick={(e) => rowOpensModal(e, r, setDetail)}
                    >
                      <td className="adminTable__muted">{r.created_at.slice(0, 19).replace('T', ' ')}</td>
                      <td>{r.name}</td>
                      <td>
                        <a className="adminTable__link" href={`mailto:${r.email}`}>
                          {r.email}
                        </a>
                      </td>
                      <td>{r.service || '—'}</td>
                      <td>
                        <span className="adminTable__pill">{r.locale || '—'}</span>
                      </td>
                      <td className="adminTable__actions">
                        <button
                          type="button"
                          className={
                            r.done ? 'adminBtn adminBtn--done adminBtn--sm' : 'adminBtn adminBtn--primary adminBtn--sm'
                          }
                          disabled={busy}
                          onClick={(e) => setDone(r.id, !r.done, e)}
                        >
                          {r.done ? 'Offen' : 'Erledigt'}
                        </button>
                        <button
                          type="button"
                          className="adminIconBtn"
                          title="Löschen"
                          aria-label="Anfrage löschen"
                          disabled={busy}
                          onClick={(e) => removeRow(r.id, e)}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {!dbError && rows.length > 0 ? (
        <p className="adminToolbar__hint">
          Tipp: <Link href="/admin" prefetch={false}>Übersicht</Link> zeigt die neuesten Anfragen. CSV enthält alle
          gespeicherten Zeilen (bis 20.000).
        </p>
      ) : null}

      {modalRow ? (
        <div className="adminModal" role="dialog" aria-modal="true" aria-labelledby="admin-contact-detail-title">
          <button
            type="button"
            className="adminModal__backdrop"
            aria-label="Schließen"
            onClick={() => setDetail(null)}
          />
          <div className="adminModal__panel" onClick={(e) => e.stopPropagation()}>
            <header className="adminModal__head">
              <h2 id="admin-contact-detail-title" className="adminModal__title">
                Anfrage #{modalRow.id}
              </h2>
              <button
                type="button"
                className="adminModal__close"
                aria-label="Schließen"
                onClick={() => setDetail(null)}
              >
                ×
              </button>
            </header>
            <div className="adminModal__grid">
              <div className="adminModal__field">
                <span className="adminModal__label">Datum</span>
                <span className="adminModal__value">{modalRow.created_at.slice(0, 19).replace('T', ' ')}</span>
              </div>
              <div className="adminModal__field">
                <span className="adminModal__label">Name</span>
                <span className="adminModal__value">{modalRow.name}</span>
              </div>
              <div className="adminModal__field adminModal__field--full">
                <span className="adminModal__label">E-Mail</span>
                <a className="adminModal__link" href={`mailto:${modalRow.email}`}>
                  {modalRow.email}
                </a>
              </div>
              <div className="adminModal__field">
                <span className="adminModal__label">Thema</span>
                <span className="adminModal__value">{modalRow.service || '—'}</span>
              </div>
              <div className="adminModal__field">
                <span className="adminModal__label">Locale</span>
                <span className="adminModal__value">{modalRow.locale || '—'}</span>
              </div>
              <div className="adminModal__field">
                <span className="adminModal__label">Status</span>
                <span className="adminModal__value">{modalRow.done ? 'Erledigt' : 'Offen'}</span>
              </div>
            </div>
            <section className="adminModal__messageBlock" aria-label="Nachricht">
              <h3 className="adminModal__messageTitle">Nachricht</h3>
              <pre className="adminModal__messageBody">{modalRow.message}</pre>
            </section>
          </div>
        </div>
      ) : null}
    </>
  );
}
