import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Datenschutz — CleanCode',
  description: 'Datenschutzerklärung gemäß DSGVO & TKG.',
};

export default function DatenschutzPage() {
  return (
    <main className="section legalPage">
      <div className="container legalPage__inner">
        <p className="legalPage__kicker">Rechtliches</p>
        <h1 className="section__title">Datenschutzerklärung</h1>
        <p className="legalPage__warn">
          <strong>Hinweis:</strong> Platzhalter zur Orientierung — bitte durch eine auf dein
          Unternehmen zugeschnittene, juristisch geprüfte Fassung ersetzen.
        </p>

        <h2 className="legalPage__h2">1. Verantwortlicher</h2>
        <p>
          CleanCode
          <br />
          [Adresse siehe Impressum]
          <br />
          E-Mail:{' '}
          <a className="legalPage__a" href="mailto:kontakt@cleancode.at">
            kontakt@cleancode.at
          </a>
        </p>

        <h2 className="legalPage__h2">2. Hosting</h2>
        <p>
          Diese Website wird gehostet bei [Anbieter eintragen, z. B. Vercel Inc., USA / EU-Region
          angeben]. Es können dadurch Logfiles (IP, Zeitstempel, User-Agent) entstehen. Details
          entnimm der Dokumentation deines Hosters und ergänze Auftragsverarbeitung/TTDPA falls
          nötig.
        </p>

        <h2 className="legalPage__h2">3. Kontaktaufnahme</h2>
        <p>
          Wenn du uns per E-Mail oder über ein Formular kontaktierst, verarbeiten wir die von dir
          mitgeteilten Daten zur Bearbeitung der Anfrage. Rechtsgrundlage: Vertrag/analog
          Art. 6 Abs. 1 lit. b DSGVO bzw. berechtigtes Interesse lit. f. Daten werden gelöscht, sobald
          sie nicht mehr erforderlich sind, sofern keine gesetzlichen Aufbewahrungspflichten
          entgegenstehen.
        </p>
        <p>
          Wenn das Kontaktformular technisch so eingestellt ist, dass Nachrichten per E-Mail-Dienst
          (z. B. Resend) zugestellt werden, gilt zusätzlich die Datenverarbeitung dieses Anbieters —
          bitte in der Privacy Policy verlinken und AV-Vertrag prüfen.
        </p>

        <h2 className="legalPage__h2">4. Webanalyse</h2>
        <p>
          <strong>Plausible (optional):</strong> Bei aktivierter Konfiguration kann eine
          datenschutzfreundliche Reichweitenmessung über Plausible erfolgen. Es werden in der Regel
          keine Cookies gesetzt.
        </p>
        <p>
          <strong>Google Analytics (optional):</strong> Nur wenn du in der Cookie-Leiste zustimmst,
          kann Google Analytics (GA4) geladen werden. Rechtsgrundlage dann Einwilligung gemäß
          Art. 6 Abs. 1 lit. a DSGVO.
        </p>

        <h2 className="legalPage__h2">5. Cookies</h2>
        <p>
          Technisch notwendige Cookies können für grundlegende Funktionen eingesetzt werden. Für
          nicht notwendige Cookies/Tracking holen wir — soweit erforderlich — vorab Einwilligung ein
          (Cookie-Banner).
        </p>

        <h2 className="legalPage__h2">6. Deine Rechte</h2>
        <p>
          Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Datenübertragbarkeit sowie Widerspruch gegen bestimmte Verarbeitungen. Außerdem hast du das
          Recht, dich bei einer Datenschutzbehörde zu beschweren (in Österreich:{' '}
          <a className="legalPage__a" href="https://www.dsb.gv.at/">
            DSB
          </a>
          ).
        </p>

        <h2 className="legalPage__h2">7. Änderungen</h2>
        <p>Wir können diese Erklärung anpassen, wenn sich Rechtslage oder Dienste ändern.</p>

        <p className="legalPage__back">
          <Link className="btn btn--ghost" href="/">
            ← Zurück zur Startseite
          </Link>
        </p>
      </div>
    </main>
  );
}
