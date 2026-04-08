import Link from 'next/link';
import { getAdminStats, listSubmissions } from '@/lib/db';

function IconToday() {
  return (
    <svg className="adminStat__iconSvg" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" opacity="0.45" />
      <path d="M12 7v6l4 2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

function IconSum() {
  return (
    <svg className="adminStat__iconSvg" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 19h16M7 15l3-8 4 10 3-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconInbox() {
  return (
    <svg className="adminStat__iconSvg" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M4 9h4l2 3h4l2-3h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconWeek() {
  return (
    <svg className="adminStat__iconSvg" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 2v4M16 2v4M4 8h16M6 4h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

const emptyStats = {
  submissionsTotal: 0,
  submissionsRecent: 0,
  visitsToday: 0,
  visitsTotal: 0,
  visitsByDay: [] as { day: string; count: number }[],
};

export default async function AdminDashboardPage() {
  let s = emptyStats;
  let statsError: string | null = null;
  let recent: Awaited<ReturnType<typeof listSubmissions>> = [];
  try {
    s = await getAdminStats();
  } catch (e) {
    console.error('getAdminStats', e);
    statsError = e instanceof Error ? e.message : 'Unbekannter Datenbankfehler';
  }
  try {
    recent = await listSubmissions(5);
  } catch (e) {
    console.error('listSubmissions (recent)', e);
  }

  const counts = s.visitsByDay.map((v) => v.count).filter((n) => Number.isFinite(n));
  const maxVisit = counts.length ? Math.max(1, ...counts) : 1;
  const chartRows = [...s.visitsByDay].sort((a, b) => a.day.localeCompare(b.day));

  return (
    <div className="adminPage">
      {statsError ? (
        <div className="adminDbError" role="alert">
          <strong>Statistik nicht ladbar.</strong> {statsError} — prüfe Schreibrechte für <code>data/admin.db</code>,
          setze <code>TURSO_DATABASE_URL</code> oder starte mit <code>npm run dev:win</code>.
        </div>
      ) : null}
      <header className="adminPage__header adminPage__header--row">
        <div>
          <h1 className="adminPage__title">Übersicht</h1>
          <p className="adminPage__lead">
            Besucherzähler: ein Eintrag pro Seiten­aufruf (ohne Admin). Kontaktanfragen kommen direkt aus dem
            Formular.
          </p>
        </div>
        <a className="adminRefreshBtn" href="/admin">
          Daten aktualisieren
        </a>
      </header>

      <section className="adminQuickLinks" aria-label="Schnellzugriff">
        <Link className="adminQuickLinks__item" href="/admin/contacts" prefetch={false}>
          <span className="adminQuickLinks__kicker">Posteingang</span>
          <span className="adminQuickLinks__title">Kontakte</span>
          <span className="adminQuickLinks__hint">Suche &amp; CSV-Export</span>
        </Link>
        <Link className="adminQuickLinks__item" href="/admin/pricing" prefetch={false}>
          <span className="adminQuickLinks__kicker">Inhalte</span>
          <span className="adminQuickLinks__title">Preise</span>
          <span className="adminQuickLinks__hint">DE / EN JSON</span>
        </Link>
        <a className="adminQuickLinks__item" href="/api/admin/export/contacts">
          <span className="adminQuickLinks__kicker">Export</span>
          <span className="adminQuickLinks__title">Alle Kontakte</span>
          <span className="adminQuickLinks__hint">CSV herunterladen</span>
        </a>
      </section>

      <div className="adminStats">
        <div className="adminStat adminStat--blue">
          <div className="adminStat__top">
            <span className="adminStat__icon" aria-hidden>
              <IconToday />
            </span>
            <span className="adminStat__value">{s.visitsToday}</span>
          </div>
          <div className="adminStat__label">Besuche heute</div>
        </div>
        <div className="adminStat adminStat--violet">
          <div className="adminStat__top">
            <span className="adminStat__icon" aria-hidden>
              <IconSum />
            </span>
            <span className="adminStat__value">{s.visitsTotal}</span>
          </div>
          <div className="adminStat__label">Besuche gesamt (alle Tage)</div>
        </div>
        <div className="adminStat adminStat--teal">
          <div className="adminStat__top">
            <span className="adminStat__icon" aria-hidden>
              <IconInbox />
            </span>
            <span className="adminStat__value">{s.submissionsTotal}</span>
          </div>
          <div className="adminStat__label">Kontaktanfragen gesamt</div>
        </div>
        <div className="adminStat adminStat--amber">
          <div className="adminStat__top">
            <span className="adminStat__icon" aria-hidden>
              <IconWeek />
            </span>
            <span className="adminStat__value">{s.submissionsRecent}</span>
          </div>
          <div className="adminStat__label">Anfragen (7 Tage)</div>
        </div>
      </div>

      {!statsError && recent.length > 0 ? (
        <section className="adminCard adminCard--recent">
          <div className="adminCard__head adminCard__head--row">
            <div>
              <h2 className="adminCard__title">Neueste Kontaktanfragen</h2>
              <p className="adminCard__hint">Die letzten fünf Einträge — vollständige Liste unter Kontakte.</p>
            </div>
            <Link className="adminCard__link" href="/admin/contacts" prefetch={false}>
              Alle anzeigen →
            </Link>
          </div>
          <div className="adminRecentTableWrap">
            <table className="adminRecentTable">
              <thead>
                <tr>
                  <th>Datum</th>
                  <th>Name</th>
                  <th>E-Mail</th>
                  <th>Thema</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((r) => (
                  <tr key={r.id} className={r.done ? 'adminRecentTable__row--done' : undefined}>
                    <td className="adminTable__muted">{r.created_at.slice(0, 16).replace('T', ' ')}</td>
                    <td>{r.name}</td>
                    <td>
                      <a className="adminTable__link" href={`mailto:${r.email}`}>
                        {r.email}
                      </a>
                    </td>
                    <td>{r.service || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <section className="adminCard adminCard--chart">
        <div className="adminCard__head">
          <h2 className="adminCard__title">Besuche · letzte 30 Tage</h2>
          <p className="adminCard__hint">Chronologisch (ältester Tag oben, neuester unten)</p>
        </div>
        <div className="visitChart">
          {chartRows.length === 0 ? (
            <p className="visitChart__empty">Noch keine Daten. Sobald jemand die öffentliche Seite aufruft, erscheinen Balken hier.</p>
          ) : (
            chartRows.map((v) => (
              <div key={v.day} className="visitChart__row">
                <span className="visitChart__day">{v.day}</span>
                <div className="visitChart__barWrap">
                  <div className="visitChart__bar" title={`${v.count} Besuche`}>
                    <div className="visitChart__fill" style={{ width: `${(v.count / maxVisit) * 100}%` }} />
                  </div>
                </div>
                <span className="visitChart__count">{v.count}</span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
