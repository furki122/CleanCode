'use client';

import { useCallback, useEffect, useState } from 'react';

const CONSENT_KEY = 'cc_analytics_consent';

/** Client-only: avoid importing next/script here (can trigger Webpack runtime errors in dev). */
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '';

export function CookieAndGa() {
  const [consent, setConsent] = useState<'unknown' | 'yes' | 'no'>('unknown');

  const accept = useCallback((yes: boolean) => {
    try {
      localStorage.setItem(CONSENT_KEY, yes ? 'yes' : 'no');
    } catch {
      /* ignore */
    }
    setConsent(yes ? 'yes' : 'no');
  }, []);

  useEffect(() => {
    try {
      const v = localStorage.getItem(CONSENT_KEY);
      if (v === 'yes' || v === 'no') setConsent(v);
    } catch {
      setConsent('no');
    }
  }, []);

  useEffect(() => {
    if (!GA_ID || consent !== 'yes') return;
    if (document.getElementById('script-gtag-js')) return;
    const ext = document.createElement('script');
    ext.id = 'script-gtag-js';
    ext.async = true;
    ext.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
    document.head.appendChild(ext);
    const inline = document.createElement('script');
    inline.id = 'script-gtag-inline';
    inline.text = [
      'window.dataLayer=window.dataLayer||[];',
      'function gtag(){dataLayer.push(arguments);}',
      'gtag("js",new Date());',
      `gtag("config",${JSON.stringify(GA_ID)},{anonymize_ip:true});`,
    ].join('');
    document.head.appendChild(inline);
  }, [consent]);

  if (!GA_ID) return null;
  if (consent !== 'unknown') return null;

  return (
    <div className="cookieBar" role="dialog" aria-label="Cookie-Einstellung">
      <p className="cookieBar__text">
        Wir nutzen optional Google Analytics zur Reichweitenmessung. Es werden nur nach Zustimmung
        gesetzt. Details in der{' '}
        <a href="/datenschutz" className="cookieBar__link">
          Datenschutzerklärung
        </a>
        .
      </p>
      <div className="cookieBar__actions">
        <button type="button" className="btn btn--primary btn--sm" onClick={() => accept(true)}>
          Einverstanden
        </button>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => accept(false)}>
          Nur notwendig
        </button>
      </div>
    </div>
  );
}
