'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { siteConfig } from '@/lib/site-config';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr('');
    setPending(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.status === 503) {
        setErr(
          'Noch kein Admin-Benutzer. Setze ADMIN_PASSWORD (mind. 8 Zeichen) und optional ADMIN_USERNAME in .env, starte den Server neu.',
        );
        return;
      }
      if (!res.ok || !data.ok) {
        setErr('Login fehlgeschlagen (Benutzername oder Passwort).');
        return;
      }
      router.replace('/admin');
      router.refresh();
    } catch {
      setErr('Netzwerkfehler.');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="adminLoginViewport">
      <div className="adminLoginFx" aria-hidden>
        <span className="adminLoginFx__orb adminLoginFx__orb--a" />
        <span className="adminLoginFx__orb adminLoginFx__orb--b" />
        <span className="adminLoginFx__grid" />
      </div>

      <div className="adminLoginCard">
        <header className="adminLoginCard__head">
          <div className="adminLoginCard__logo">
            <img src="/assets/logos/cleancode-logo.png" alt="" width={48} height={48} decoding="async" />
          </div>
          <div className="adminLoginCard__titles">
            <p className="adminLoginCard__kicker">{siteConfig.brand}</p>
            <h1 className="adminLoginCard__title">Admin</h1>
            <p className="adminLoginCard__subtitle">Internes Dashboard · Preise &amp; Kontakte</p>
          </div>
        </header>

        {err ? (
          <div className="adminLoginCard__alert" role="alert">
            {err}
          </div>
        ) : null}

        <form className="adminLoginForm" onSubmit={onSubmit}>
          <label className="adminLoginForm__label" htmlFor="admin-user">
            Benutzername
          </label>
          <input
            id="admin-user"
            className="adminLoginForm__input"
            type="text"
            name="username"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="z. B. admin"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <label className="adminLoginForm__label" htmlFor="admin-pw">
            Passwort
          </label>
          <input
            id="admin-pw"
            className="adminLoginForm__input"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="adminLoginForm__submit" type="submit" disabled={pending}>
            {pending ? (
              <span className="adminLoginForm__pending">
                <span className="adminLoginForm__spinner" aria-hidden />
                Anmeldung…
              </span>
            ) : (
              'Anmelden'
            )}
          </button>
        </form>
      </div>

      <a className="adminLoginFooter" href="/">
        Zur öffentlichen Website
      </a>
    </div>
  );
}
