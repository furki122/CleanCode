'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { SiteContact } from '@/lib/site-contact';

export function AdminSiteContactForm({
  initialContact,
  dbError,
}: {
  initialContact: SiteContact;
  dbError: string | null;
}) {
  const router = useRouter();
  const [email, setEmail] = useState(initialContact.email);
  const [phone, setPhone] = useState(initialContact.phone);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setEmail(initialContact.email);
    setPhone(initialContact.phone);
  }, [initialContact]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setSaving(true);
    try {
      const res = await fetch('/api/admin/site-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, phone }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        if (data.error === 'invalid_email') {
          setMsg({ type: 'err', text: 'Bitte eine gültige E-Mail-Adresse eingeben.' });
        } else if (data.error === 'phone_too_long') {
          setMsg({ type: 'err', text: 'Telefonnummer ist zu lang.' });
        } else {
          setMsg({ type: 'err', text: 'Speichern fehlgeschlagen.' });
        }
        return;
      }
      setMsg({ type: 'ok', text: 'Gespeichert. Startseite & Footer nutzen die neuen Daten.' });
      router.refresh();
    } catch {
      setMsg({ type: 'err', text: 'Netzwerkfehler.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="adminCard adminClients" onSubmit={save}>
      <p className="adminPage__lead" style={{ marginTop: 0 }}>
        Diese Daten erscheinen im Kontaktbereich, im Footer und (E-Mail) beim Formular-Versand an die richtige
        Adresse.
      </p>
      <div className="adminUsersForm__row">
        <label className="adminUsersForm__label" htmlFor="site-email">
          E-Mail (öffentlich)
        </label>
        <input
          id="site-email"
          className="adminUsersForm__input"
          style={{ maxWidth: '28rem' }}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={!!dbError}
        />
      </div>
      <div className="adminUsersForm__row">
        <label className="adminUsersForm__label" htmlFor="site-phone">
          Telefon (optional, z. B. +43 660 1234567)
        </label>
        <input
          id="site-phone"
          className="adminUsersForm__input"
          style={{ maxWidth: '28rem' }}
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+43 …"
          disabled={!!dbError}
        />
      </div>
      <div className="adminUsersForm__actions">
        <button className="adminPricing__btnPrimary" type="submit" disabled={saving || !!dbError}>
          {saving ? 'Speichern…' : 'Speichern'}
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
