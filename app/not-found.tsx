import Image from 'next/image';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="notFound">
      <div className="container notFound__inner">
        <Link className="brand brand--lockup brand--lockupSmall" href="/" aria-label="CleanCode">
          <Image
            className="brand__logo"
            src="/assets/logos/cleancode-logo.png"
            width={256}
            height={256}
            alt=""
          />
        </Link>
        <p className="notFound__kicker">404</p>
        <h1 className="section__title">Seite nicht gefunden</h1>
        <p className="section__subtitle">
          Diese Adresse gibt es hier nicht. Zurück zur Startseite oder zur englischen Version.
        </p>
        <div className="notFound__actions">
          <Link className="btn btn--primary" href="/">
            Start (DE)
          </Link>
          <Link className="btn btn--ghost" href="/en">
            Home (EN)
          </Link>
        </div>
      </div>
    </div>
  );
}
