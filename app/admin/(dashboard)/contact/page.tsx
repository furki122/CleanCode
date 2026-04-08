import { AdminSiteContactForm } from '@/components/AdminSiteContactForm';
import { getSiteContact } from '@/lib/site-contact';
import { siteConfig } from '@/lib/site-config';

export default async function AdminContactPage() {
  let contact: Awaited<ReturnType<typeof getSiteContact>> = {
    email: siteConfig.email,
    phone: '',
  };
  let dbError: string | null = null;
  try {
    contact = await getSiteContact();
  } catch (e) {
    console.error('getSiteContact', e);
    dbError = e instanceof Error ? e.message : 'Datenbankfehler';
  }

  return (
    <div className="adminPage">
      {dbError ? (
        <div className="adminDbError" role="alert">
          <strong>Kontaktdaten nicht ladbar.</strong> {dbError}
        </div>
      ) : null}
      <header className="adminPage__header">
        <h1 className="adminPage__title">Kontakt &amp; Footer</h1>
        <p className="adminPage__lead">E-Mail und Telefon für Website und Impressum-Kontaktzeile.</p>
      </header>

      <AdminSiteContactForm initialContact={contact} dbError={dbError} />
    </div>
  );
}
