'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/messages';
import { getMessages } from '@/lib/messages';

export function ContactForm({ locale }: { locale: Locale }) {
  const m = getMessages(locale).contact.form;
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name'),
          email: fd.get('email'),
          service: fd.get('service'),
          message: fd.get('message'),
          locale,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };

      if (res.ok && data.ok) {
        setStatus('ok');
        form.reset();
        return;
      }

      setStatus('err');
      return;
    } catch {
      setStatus('err');
      return;
    }
  }

  return (
    <form className="form" id="leadForm" onSubmit={onSubmit}>
      {status === 'ok' ? (
        <p className="form__notice form__notice--success" role="status">
          {m.success}
        </p>
      ) : null}
      {status === 'err' ? (
        <p className="form__notice form__notice--error" role="alert">
          {m.error}
        </p>
      ) : null}

      <div className="form__row">
        <label className="form__label" htmlFor={`cf-name-${locale}`}>
          {m.name}
        </label>
        <input
          className="form__input"
          id={`cf-name-${locale}`}
          name="name"
          autoComplete="name"
          required
        />
      </div>

      <div className="form__row">
        <label className="form__label" htmlFor={`cf-email-${locale}`}>
          {m.email}
        </label>
        <input
          className="form__input"
          id={`cf-email-${locale}`}
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>

      <div className="form__row">
        <label className="form__label" htmlFor={`cf-service-${locale}`}>
          {m.service}
        </label>
        <select className="form__input" id={`cf-service-${locale}`} name="service" required>
          {m.serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="form__row">
        <label className="form__label" htmlFor={`cf-message-${locale}`}>
          {m.message}
        </label>
        <textarea
          className="form__input form__textarea"
          id={`cf-message-${locale}`}
          name="message"
          rows={5}
          placeholder={m.messagePh}
          required
        />
      </div>

      <button className="btn btn--primary btn--full" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? m.sending : m.submit}
      </button>
      <p className="fineprint">{m.fineprint}</p>
    </form>
  );
}
