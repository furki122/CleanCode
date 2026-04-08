import { AdminContactsTable } from '@/components/AdminContactsTable';
import { listSubmissions } from '@/lib/db';

export default async function AdminContactsPage() {
  let rows: Awaited<ReturnType<typeof listSubmissions>> = [];
  let dbError: string | null = null;
  try {
    rows = await listSubmissions(200);
  } catch (e) {
    console.error('listSubmissions', e);
    dbError = e instanceof Error ? e.message : 'Datenbankfehler';
  }

  return (
    <div className="adminPage">
      {dbError ? (
        <div className="adminDbError" role="alert">
          <strong>Kontakte nicht ladbar.</strong> {dbError}
        </div>
      ) : null}
      <header className="adminPage__header">
        <h1 className="adminPage__title">Kontaktanfragen</h1>
        <p className="adminPage__lead">
          Einträge aus dem Kontaktformular, neueste zuerst. Erledigt markieren, löschen (×), Suche und CSV-Export (bis
          20.000 Zeilen).
        </p>
      </header>

      <AdminContactsTable rows={rows} dbError={dbError} />
    </div>
  );
}
