import { AdminClientsPanel } from '@/components/AdminClientsPanel';
import { getClientLogos } from '@/lib/client-logos-store';

export default async function AdminClientsPage() {
  let logos: Awaited<ReturnType<typeof getClientLogos>> = [];
  let dbError: string | null = null;
  try {
    logos = await getClientLogos();
  } catch (e) {
    console.error('getClientLogos', e);
    dbError = e instanceof Error ? e.message : 'Datenbankfehler';
  }

  return (
    <div className="adminPage">
      {dbError ? (
        <div className="adminDbError" role="alert">
          <strong>Kundenlogos nicht ladbar.</strong> {dbError}
        </div>
      ) : null}
      <header className="adminPage__header">
        <h1 className="adminPage__title">Kunden &amp; Logos</h1>
        <p className="adminPage__lead">
          Logos für die Leiste unter „Referenzen“ auf der Startseite (DE/EN gleich). PNG, JPG, WebP oder SVG, max. ca. 2
          MB. Firmenname erscheint unter dem Bild.
        </p>
      </header>

      <AdminClientsPanel initialLogos={logos} dbError={dbError} />
    </div>
  );
}
