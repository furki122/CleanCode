# portfolio-website

One-Pager für CleanCode (Websites, Apps, Logo, Hosting) — umgesetzt mit **Next.js** (App Router).

## Start

```bash
npm install
npm run dev
```

**Hinweis:** **Weiße Seite**, **500** auf `/admin/login` und **404** auf `_next/static/chunks/fallback/…` (= Next.js-Fallback bei kaputtem Dev-Build): fast immer **Port 3000 blockiert** oder **`.next` inkonsistent**.

1. **Windows (empfohlen):** im Ordner `portfolio-website`: **`npm run dev:win`** — beendet Prozesse auf Port 3000, löscht `.next`, startet den Dev-Server neu.
2. Alternativ: **`npm run dev:fix`** oder alle `npm run dev`‑Terminals stoppen, dann **`npm run dev:fresh`**.

Danach **Hard-Reload** (Strg+Shift+R) oder **Inkognito** testen.

**Diagnose:** Schwarze Seite nur mit Text `Internal Server Error` und **kein** Next-Layout → oft **nicht** dieses Projekt, sondern ein **fremder Dienst** auf Port 3000. Prüfen: im Browser **`http://localhost:3000/api/health`** — muss JSON wie `{"ok":true,"app":"cleancode-portfolio",...}` sein. Wenn nicht: falsches Programm auf 3000 → **`npm run dev:win`** ausführen oder **`npm run dev:alt`** und **`http://localhost:3001/admin/login`** nutzen.

**Ungestylte Admin-Login-Seite** und Konsole mit **404** auf `layout.css`, `main-app.js`, `page.js`: statische Next-Dateien unter `/_next/` laden nicht — meist **kaputter `.next`-Ordner** oder fremder Prozess auf Port 3000. **`npm run dev:win`** ausführen. Die Middleware schließt **`/_next/*`** aus, damit Webpack/CSS/HMR nicht an der Middleware hängen.

**Seite zeigt** `missing required error components, refreshing...` **und die Konsole spammt** `GET /admin/login 500`: Next.js findet im Dev die internen **Fehler-Chunks** nicht (typisch bei **gleichzeitig laufenden** `next dev`-Instanzen oder **halbgelöschtem** `.next`). **Nur einen** Dev-Server pro Projekt: **`npm run dev:win`** (zeigt vor dem Beenden die **Kommandozeile** des Prozesses auf dem Port — prüfen, ob wirklich dieses Repo). Wenn `.next` sich nicht löschen lässt: andere Terminals/Cursor-Tasks schließen, ggf. Ordner manuell löschen.

Öffne [http://localhost:3000](http://localhost:3000).

Produktion:

```bash
npm run build
npm start
```

## Online stellen

Static Export ist optional; Standard ist **`next build`** auf z. B. **Vercel**, **Netlify** („Next.js“-Preset) oder Node-Hosting mit `npm start`.

Öffentliche Dateien liegen unter **`public/`** (u. a. `public/assets/`).

## Sprachen

- **Deutsch:** `/`
- **Englisch:** `/en`  
  Texte in `lib/messages/de.ts` und `lib/messages/en.ts` (das ist die „leichte CMS“-Schicht für Inhalte).

## Umgebungsvariablen (optional)

| Variable | Zweck |
|----------|--------|
| `NEXT_PUBLIC_SITE_URL` | Kanonische URL (z. B. `https://cleancode.at`) für Sitemap, Metadata, JSON-LD |
| `NEXT_PUBLIC_MEETING_URL` | Calendly / Cal.com Link für die Kontakt-Karte |
| `NEXT_PUBLIC_WHATSAPP_URL` | `https://wa.me/...` |
| `NEXT_PUBLIC_WHATSAPP_LABEL` | Anzeige-Text (z. B. `+43 …`) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Plausible Analytics (ohne Cookie-Banner nötig) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 — lädt erst nach Zustimmung im Cookie-Banner |
| `RESEND_API_KEY` | Server-Mail für `/api/contact` |
| `RESEND_FROM` | Absender bei Resend, z. B. `CleanCode <onboarding@resend.dev>` |
| `CONTACT_INBOX` | Ziel-E-Mail (Standard: `kontakt@cleancode.at`) |

Ohne Resend: das Formular fällt auf **mailto:** zurück.

## Admin-Dashboard (`/admin`)

Nach dem Login erreichst du **Übersicht** (Besuchsstatistik, neueste Kontakte, Schnellzugriff), **Kontakte** (Suche, Tabellenansicht) und **Preise** (JSON-Editor pro Sprache). **CSV-Export** aller Kontakte: Button auf der Kontakt-Seite oder Kachel auf der Übersicht (`/api/admin/export/contacts`, UTF-8 mit BOM für Excel).

| Variable | Zweck |
|----------|--------|
| `ADMIN_PASSWORD` | Legt beim **ersten** Start den ersten Admin-Benutzer an (mind. 8 Zeichen), wenn `admin_users` noch leer ist. Danach Login mit Benutzername + Passwort. |
| `ADMIN_USERNAME` | Optional; Standard `admin`. Nur Kleinbuchstaben, Ziffern, Unterstrich, 3–32 Zeichen. Weitere Admins unter **Admin → Benutzer**. |
| `ADMIN_SECRET` | Geheimnis für JWT-Session (in Prod. empfehlenswert, mindestens 16 Zeichen); lokal gibt es einen Dev-Fallback |
| `TURSO_DATABASE_URL` | Optional: Remote-DB (Turso). Ohne: lokale SQLite-Datei `data/admin.db` |
| `TURSO_AUTH_TOKEN` | Nur mit Turso-Remote-URL nötig |

Die lokale Datenbank liegt in **`data/`** (in `.gitignore`). Auf Serverless ohne persistentes Dateisystem bitte **Turso** o. Ä. setzen, sonst gehen Einträge verloren bzw. jede Instanz hat einen leeren Stand.

Falls **`/admin` nach dem Login mit 500** abbricht: Next bindelt **`@libsql/client`** über `serverExternalPackages` in **`next.config.ts`** korrekt aus. Nach Änderungen an der Config immer **`npm run clean`** und Dev neu starten. Ohne DB-Zugriff zeigt das Dashboard einen Hinweis statt harter 500.

**Hinweis:** Die Besuchsstatistik zählt Seitenaufrufe per `POST /api/analytics` (ein Request pro Ladung, ohne Admin-Routen). Das ist eine einfache interne Metrik — kein Ersatz für Plausible/GA.

## Anpassen

- **Marke, Links, Analytics-Flags:** `lib/site-config.ts`
- **Alle Fließtexte / Sektionen:** `lib/messages/de.ts`, `lib/messages/en.ts`
- **Layout & SEO-Basis:** `app/layout.tsx`
- **Styling:** `styles-light.css` (Import in `app/globals.css`)

## Dateien (Auszug)

- `components/HomePageView.tsx` — Startseite (DE/EN)
- `components/ContactForm.tsx` — Kontaktformular (API + Mailto-Fallback)
- `components/ClientEffects.tsx` — Scroll-Reveal, Parallax, Karten-Tilt, Mobile-Nav
- `app/api/contact/route.ts` — Resend-Integration
- `app/impressum`, `app/datenschutz` — Platzhalter-Rechtstexte (bitte prüfen lassen!)
- `app/sitemap.ts`, `app/robots.ts` — SEO
- `public/assets/` — statische Medien
