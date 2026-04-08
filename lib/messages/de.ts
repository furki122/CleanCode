import type { HomeMessages } from './types';

export const de: HomeMessages = {
  nav: {
    services: 'Leistungen',
    showcase: 'Einblicke',
    refs: 'Referenzen',
    pricing: 'Preise',
    projects: 'Projekte',
    caseStudy: 'Case Study',
    process: 'Ablauf',
    faq: 'FAQ',
    contact: 'Kontakt',
    cta: 'Projekt anfragen',
  },
  lang: { switchTo: 'English', otherLocale: 'en', otherPath: '/en' },
  skip: 'Zum Inhalt springen',
  hero: {
    pill: 'Verfügbar für neue Projekte',
    titleWebsites: 'Websites',
    titleAnd: '&',
    titleApps: 'Apps',
    titleRest: ' die Kunden bringen.',
    subtitle:
      'Wir erstellen Websites, Apps, Landingpages und Logos, kümmern uns um Cloud Hosting — auf Wunsch auch Flyer.',
    chipsLabel: 'Angebot',
    chips: ['Websites', 'Apps', 'Landingpages', 'Logo', 'Cloud Hosting', 'Flyer'],
    ctaPrimary: 'Kostenloses Erstgespräch',
    ctaSecondary: 'Arbeiten ansehen',
    statsLabel: 'Highlights',
    stats: [
      { label: 'Lieferzeit', value: '7–14 Tage' },
      { label: 'Tech', value: 'Web · App · Logo' },
      { label: 'Ziel', value: 'Mehr Anfragen' },
    ],
  },
  showcase: {
    kicker: 'Einblicke',
    title: 'Web, Print, Branding & App — direkt sichtbar',
    captions: { web: 'Website', print: 'Flyer / Print', app: 'App', brand: 'Branding / Logo' },
    projectAlt: {
      web: 'Beispiel Website',
      print: 'Beispiel Flyer',
      app: 'Beispiel App',
      brand: 'Beispiel-Übersicht: Marken und Logo-Variationen',
    },
  },
  services: {
    title: 'Leistungen',
    subtitle:
      'Alles, was du brauchst, um online professionell aufzutreten und Anfragen zu gewinnen.',
    items: [
      {
        title: 'Landingpages',
        text: 'Perfekt für Ads, Angebote und Produkt-Launches — klare Botschaft, starke CTAs, hohe Conversion.',
        bullets: ['Copy-Struktur & Sektionen', 'Schnell (Core Web Vitals)', 'Tracking-ready (GA/Pixel)'],
      },
      {
        title: 'Business-Webseiten',
        text: 'Seriös, modern und mobiloptimiert — damit du Vertrauen aufbaust und gefunden wirst.',
        bullets: ['SEO-Basics', 'Kontakt/WhatsApp/Termin', 'Mehrsprachig möglich'],
      },
      {
        title: 'Logo & Markenzeichen',
        text: 'Wortmarke, Bildmarke oder Kombination — klar erkennbar, skalierbar, passend zu Web und Print.',
        bullets: ['SVG & PNG (Web, Social, Druck)', 'Varianten (hell/dunkel, Icon)', 'Farben & kurze Marken-Regeln'],
      },
      {
        title: 'Apps, Web-Apps & Cloud',
        text: 'Von MVP bis Produkt — schnell iterieren, sauber skalieren, gute UX.',
        bullets: ['Prototyp → MVP → Release', 'Login, Payments, Admin', 'Cloud Hosting & Server'],
      },
    ],
    addonsTitle: 'Add-ons',
    addonsSubtitle: 'Optional, wenn du alles aus einer Hand willst.',
    addons: [
      {
        title: 'Flyer & Print Design',
        text: 'Professionelle Flyer/Visitenkarten passend zur Website — einheitlicher Auftritt.',
        bullets: ['Modernes Layout', 'Druckfertige Datei (PDF)'],
      },
      {
        title: 'Cloud Hosting Setup',
        text: 'Ich bringe deine Seite online: Deployment, SSL, Performance und saubere Weitergabe.',
        bullets: ['Hosting-Setup & Deployment', 'Domain/SSL Unterstützung'],
      },
    ],
  },
  testimonials: {
    title: 'Referenzen & Stimmen',
    subtitle: 'Vertrauen entsteht durch klare Ergebnisse.',
    exampleNote: 'Beispiel',
    items: [
      {
        quote: 'Die neue Seite bringt spürbar mehr Anfragen — und wirkt endlich so professionell wie unser Service.',
        name: 'Alex M.',
        role: 'Dienstleister, Wien',
      },
      {
        quote: 'Schnelle Lieferung, saubere Umsetzung. Genau das, was wir für den Launch gebraucht haben.',
        name: 'S. Kaya',
        role: 'Gastronomie',
      },
      {
        quote: 'Vom MVP bis Live: pragmatisch, technisch solid — ideal für unser Wachstum.',
        name: 'Team Lead',
        role: 'Early-Stage Startup',
      },
    ],
    logosTitle: 'Auswahl an Kunden & Partnern',
  },
  pricing: {
    title: 'Pakete & Richtwerte',
    subtitle:
      'Transparente Orientierung — nach dem Kurz-Call gibt es ein fixes Angebot. Alle Preise zzgl. USt.',
    footnote: 'Individuelle Anpassungen (z. B. Shop, Buchungstool, Mehrsprachigkeit) im Angebot.',
    cta: 'Unverbindlich Angebot anfragen',
    tiers: [
      {
        name: 'Landingpage',
        price: 'ab 1.490 €',
        note: 'Ideal für Ads & Launches',
        bullets: ['1 Seite, Conversion-Struktur', 'Mobile-first, schnell', 'Tracking vorbereitet'],
      },
      {
        name: 'Business-Webseite',
        price: 'ab 2.900 €',
        note: 'Mehrseitig, SEO-Basics',
        bullets: ['5–8 Seiten typisch', 'Kontakt/Termin/WhatsApp', 'Performance & Pflegehinweis'],
        highlighted: true,
      },
      {
        name: 'Web-App / MVP',
        price: 'auf Anfrage',
        note: 'Umfang in 15–20 Min klären',
        bullets: ['Prototyp & Scope', 'Auth, Payments optional', 'Roadmap bis Release'],
      },
    ],
  },
  caseStudy: {
    sectionKicker: 'Case Study',
    title: 'Mehr Reservierungen für ein Catering-Team',
    labels: { problem: 'Ausgangslage', solution: 'Lösung', outcome: 'Ergebnis' },
    problem:
      'Anfragen liefen über WhatsApp und Zettel — die ältere Webseite wirkte veraltet und war auf dem Handy schwer nutzbar.',
    solution:
      'Neue, klare Business-Seite mit Menü-Highlights, Vertrauenssektion und starkem Kontakit-CTA; ergänzend ein druckfertiger Flyer mit QR zur Speisekarte.',
    outcome:
      'Weniger Rückfragen, strukturiertere Leads, einheitlicher Auftritt online und auf der Veranstaltung vor Ort.',
    tag1: 'Web',
    tag2: 'Print',
  },
  tech: {
    title: 'Technik & Qualität',
    subtitle:
      'Moderne Basis für schnelle Ladezeiten, gute SEO-Signale und zukunftssichere Wartung.',
    items: [
      'Next.js (React)',
      'Semantisches HTML & Performance',
      'Sauberes CSS, responsive Layout',
      'Git-basierte Entwicklung',
      'Deployment & SSL',
      'Barrierearmut (Basis)',
    ],
  },
  projects: {
    title: 'Ausgewählte Projekte',
    subtitle: 'Kurzbeschreibungen zu den Beispielen oben.',
    items: [
      {
        tags: ['Webseite', 'Speed'],
        title: 'Business-Seite für Dienstleister',
        text: 'Modernes Design, klare Angebote, optimiert für mobile Anfragen.',
        meta: ['Design', 'SEO', 'Conversion'],
      },
      {
        tags: ['Flyer', 'Print'],
        title: 'Flyer & Menükarten',
        text: 'Auffällige Print-Vorlagen für Gastronomie & Events — druckfertig, markenkonform.',
        meta: ['Layout', 'PDF', 'QR & Kontakt'],
      },
      {
        tags: ['App', 'MVP'],
        title: 'MVP für Mobile App',
        text: 'Schneller Prototyp, saubere Architektur, ready zum Iterieren.',
        meta: ['UI', 'Auth', 'Release'],
      },
    ],
    cta: 'Dein Projekt hier platzieren',
  },
  process: {
    title: 'So läuft’s ab',
    subtitle: 'Klarer Prozess, schnelle Ergebnisse. Du bekommst Updates, wir entscheiden gemeinsam.',
    steps: [
      {
        num: '1',
        title: 'Kurz-Call (15–20 Min)',
        text: 'Ziel, Zielgruppe, Angebot. Danach bekommst du ein klares Mini-Konzept.',
      },
      {
        num: '2',
        title: 'Design & Struktur',
        text: 'Layout, Copy-Struktur, Sektionen — schnell abstimmen, direkt umsetzen.',
      },
      {
        num: '3',
        title: 'Entwicklung & Launch',
        text: 'Sauberer Code, schnelle Seite, Hosting/Domain-Setup — dann live gehen.',
      },
    ],
  },
  faq: {
    title: 'FAQ',
    subtitle: 'Die häufigsten Fragen — kurz beantwortet.',
    items: [
      {
        q: 'Wie schnell kannst du liefern?',
        a: 'Landingpages oft in 7–10 Tagen, Business-Webseiten 10–14 Tage. Bei Apps hängt’s vom Umfang ab.',
      },
      {
        q: 'Machst du auch Texte & Bilder?',
        a: 'Ich kann Copy-Struktur und Textentwürfe liefern. Bilder können wir mit deinem Material oder Stock/AI umsetzen.',
      },
      {
        q: 'Was kostet das?',
        a: 'Hängt vom Umfang ab. Du bekommst nach dem Kurz-Call ein klares Angebot (Fixpreis oder Paket).',
      },
    ],
  },
  contact: {
    title: 'Projekt anfragen',
    subtitle: 'Schreib mir kurz, was du brauchst — ich antworte schnell mit den nächsten Schritten.',
    emailKicker: 'E‑Mail',
    emailHint: 'Klicken zum Schreiben',
    meetingKicker: 'Termin',
    meetingValue: '15–20 Minuten',
    meetingHint: 'Online-Call buchen',
    form: {
      name: 'Name',
      email: 'E‑Mail',
      service: 'Worum geht’s?',
      message: 'Kurzbeschreibung',
      messagePh: 'Ziel, Inhalt, Deadline — 3 Sätze reichen.',
      submit: 'Anfrage senden',
      fineprint:
        'Deine Anfrage wird gespeichert und im Admin-Bereich sichtbar. Optional bekommen wir zusätzlich eine Server-Mail (Resend), falls konfiguriert.',
      sending: 'Senden…',
      success: 'Danke — wir melden uns bald.',
      error: 'Senden fehlgeschlagen. Bitte kurz per E‑Mail melden.',
      serviceOptions: [
        'Landingpage',
        'Business-Webseite',
        'Logo & Markenzeichen',
        'Web-App',
        'Android-App',
        'Ich bin unsicher',
      ],
    },
  },
  footer: {
    rights: 'Alle Rechte vorbehalten.',
    top: 'Nach oben',
    contact: 'Kontakt',
    impressum: 'Impressum',
    privacy: 'Datenschutz',
  },
};
