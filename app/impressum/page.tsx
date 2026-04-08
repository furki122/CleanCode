import type { Metadata } from 'next';
import Link from 'next/link';
import { getSiteContact, phoneToTelHref } from '@/lib/site-contact';

export const metadata: Metadata = {
  title: 'Impressum — CleanCode',
  description: 'Impressum und gesetzliche Anbieterkennzeichnung.',
};

export default async function ImpressumPage() {
  const contact = await getSiteContact();
  const phoneHref = phoneToTelHref(contact.phone);
  return (
    <main className="section legalPage">
      <div className="container legalPage__inner">
        <p className="legalPage__kicker">Rechtliches</p>
        <h1 className="section__title">Impressum</h1>
        <p className="legalPage__warn">
          <strong>Hinweis:</strong> Platzhaltertext — bitte durch vollständige, rechtskonforme Angaben
          ersetzen (Unternehmensform, UID, Aufsichtsbehörde, etc. wo nötig).
        </p>

        <h2 className="legalPage__h2">Medieninhaber</h2>
        <p>
          CleanCode
          <br />
          [Vor- und Nachname / Firmenwortlaut]
          <br />
          [Straße Hausnummer]
          <br />
          [PLZ Ort, Österreich]
        </p>

        <h2 className="legalPage__h2">Kontakt</h2>
        <p>
          E-Mail:{' '}
          <a className="legalPage__a" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          {contact.phone && phoneHref !== '#' ? (
            <>
              <br />
              Telefon:{' '}
              <a className="legalPage__a" href={phoneHref}>
                {contact.phone}
              </a>
            </>
          ) : null}
        </p>

        <h2 className="legalPage__h2">Unternehmensgegenstand</h2>
        <p>Entwicklung von Websites, Apps und verwandten digitalen Dienstleistungen.</p>

        <h2 className="legalPage__h2">UID-Nummer / Register</h2>
        <p>[falls zutreffend: UID, Firmenbuchnummer, Firmenbuchgericht]</p>

        <h2 className="legalPage__h2">Berufsrecht / Kammer</h2>
        <p>[falls zutreffend: Berufszugehörigkeit, Kammer, Berufsbezeichnung, verliehen in]</p>

        <h2 className="legalPage__h2">Haftung für Inhalte</h2>
        <p>
          Wir erstellen die Inhalte dieser Webseite mit Sorgfalt, übernehmen jedoch keine Gewähr für
          Vollständigkeit oder Aktualität. Verbindliche Auskünfte erteilen wir auf Anfrage.
        </p>

        <h2 className="legalPage__h2">Haftung für Links</h2>
        <p>
          Diese Website kann Links zu externen Webseiten Dritter enthalten. Auf deren Inhalte haben wir
          keinen Einfluss; für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
          verantwortlich.
        </p>

        <h2 className="legalPage__h2">Urheberrecht</h2>
        <p>
          Die durch den Seitenbetreiber erstellten Inhalte unterliegen dem Urheberrecht. Eine
          Vervielfältigung oder Verwendung außerhalb der Grenzen des Urheberrechts bedarf der
          schriftlichen Zustimmung.
        </p>

        <p className="legalPage__back">
          <Link className="btn btn--ghost" href="/">
            ← Zurück zur Startseite
          </Link>
        </p>
      </div>
    </main>
  );
}
