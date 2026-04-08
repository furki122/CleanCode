import { AdminUsersPanel } from '@/components/AdminUsersPanel';
import type { AdminUserListRow } from '@/lib/db';
import { listAdminUsers } from '@/lib/db';

export default async function AdminUsersPage() {
  let users: AdminUserListRow[] = [];
  let dbError: string | null = null;
  try {
    users = await listAdminUsers();
  } catch (e) {
    console.error('listAdminUsers', e);
    dbError = e instanceof Error ? e.message : 'Datenbankfehler';
  }

  return (
    <div className="adminPage">
      {dbError ? (
        <div className="adminDbError" role="alert">
          <strong>Benutzer nicht ladbar.</strong> {dbError}
        </div>
      ) : null}
      <header className="adminPage__header">
        <h1 className="adminPage__title">Admin-Benutzer</h1>
        <p className="adminPage__lead">
          Weitere Zugänge anlegen (Benutzername: Kleinbuchstaben, Ziffern, Unterstrich, 3–32 Zeichen). Passwort
          mindestens 8 Zeichen. Der letzte verbleibende Benutzer kann nicht gelöscht werden.
        </p>
      </header>

      <AdminUsersPanel initialUsers={users} dbError={dbError} />
    </div>
  );
}
