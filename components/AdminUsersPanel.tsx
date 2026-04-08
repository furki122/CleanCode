'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { AdminUserListRow } from '@/lib/db';

export function AdminUsersPanel({
  initialUsers,
  dbError,
}: {
  initialUsers: AdminUserListRow[];
  dbError: string | null;
}) {
  const router = useRouter();
  const [users, setUsers] = useState(initialUsers);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [pending, setPending] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);

  useEffect(() => {
    setUsers(initialUsers);
  }, [initialUsers]);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setPending(true);
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        const map: Record<string, string> = {
          duplicate: 'Dieser Benutzername ist schon vergeben.',
          weak_password: 'Passwort mindestens 8 Zeichen.',
          invalid_username:
            'Benutzername: 3–32 Zeichen, nur a–z, 0–9 und Unterstrich (wird klein geschrieben).',
        };
        setMsg({ type: 'err', text: map[data.error ?? ''] ?? 'Anlegen fehlgeschlagen.' });
        return;
      }
      setUsername('');
      setPassword('');
      setMsg({ type: 'ok', text: 'Benutzer angelegt.' });
      router.refresh();
    } catch {
      setMsg({ type: 'err', text: 'Netzwerkfehler.' });
    } finally {
      setPending(false);
    }
  }

  async function onDelete(id: number) {
    if (!window.confirm('Diesen Benutzer wirklich löschen?')) return;
    setBusyId(id);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        if (data.error === 'last_user') {
          setMsg({ type: 'err', text: 'Der letzte Admin-Benutzer kann nicht gelöscht werden.' });
        } else {
          setMsg({ type: 'err', text: 'Löschen fehlgeschlagen.' });
        }
        return;
      }
      setMsg({ type: 'ok', text: 'Benutzer gelöscht.' });
      router.refresh();
    } catch {
      setMsg({ type: 'err', text: 'Netzwerkfehler.' });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <>
      <div className="adminCard">
        <h2 className="adminCard__title adminCard__title--inline">Neuen Benutzer anlegen</h2>
        <form className="adminUsersForm" onSubmit={onCreate}>
          <div className="adminUsersForm__row">
            <label className="adminUsersForm__label" htmlFor="new-admin-user">
              Benutzername
            </label>
            <input
              id="new-admin-user"
              className="adminUsersForm__input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              placeholder="z. B. maria"
              required
            />
          </div>
          <div className="adminUsersForm__row">
            <label className="adminUsersForm__label" htmlFor="new-admin-pw">
              Passwort
            </label>
            <input
              id="new-admin-pw"
              className="adminUsersForm__input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              placeholder="mind. 8 Zeichen"
              minLength={8}
              required
            />
          </div>
          <div className="adminUsersForm__actions">
            <button className="adminPricing__btnPrimary" type="submit" disabled={pending || !!dbError}>
              {pending ? 'Lege an…' : 'Anlegen'}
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
      </div>

      <div className="adminCard adminCard--table">
        <h2 className="adminCard__title adminCard__title--inline">Bestehende Benutzer</h2>
        <div className="adminTable-wrap">
          <table className="adminTable">
            <thead>
              <tr>
                <th>ID</th>
                <th>Benutzername</th>
                <th>Seit</th>
                <th className="adminTable__colAct" aria-label="Aktion" />
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="adminTable__empty">
                    {dbError ? '—' : 'Noch keine Einträge (sollte nach erstem Start mit ADMIN_PASSWORD nicht passieren).'}
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id}>
                    <td className="adminTable__muted">{u.id}</td>
                    <td>{u.username}</td>
                    <td className="adminTable__muted">{u.created_at.slice(0, 19).replace('T', ' ')}</td>
                    <td className="adminTable__actions">
                      <button
                        type="button"
                        className="adminIconBtn"
                        title={users.length <= 1 ? 'Letzter Benutzer' : 'Löschen'}
                        aria-label="Benutzer löschen"
                        disabled={busyId === u.id || users.length <= 1 || !!dbError}
                        onClick={() => onDelete(u.id)}
                      >
                        ×
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
