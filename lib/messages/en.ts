import type { HomeMessages } from './types';

export const en: HomeMessages = {
  nav: {
    services: 'Services',
    showcase: 'Work',
    refs: 'References',
    pricing: 'Pricing',
    projects: 'Projects',
    caseStudy: 'Case study',
    process: 'Process',
    faq: 'FAQ',
    contact: 'Contact',
    cta: 'Request a project',
  },
  lang: { switchTo: 'Deutsch', otherLocale: 'de', otherPath: '/' },
  skip: 'Skip to content',
  hero: {
    pill: 'Available for new projects',
    titleWebsites: 'Websites',
    titleAnd: '&',
    titleApps: 'Apps',
    titleRest: ' that win customers.',
    subtitle:
      'We build websites, apps, landing pages and logos, handle cloud hosting — and flyers on request.',
    chipsLabel: 'Offer',
    chips: ['Websites', 'Apps', 'Landing pages', 'Logo', 'Cloud hosting', 'Flyers'],
    ctaPrimary: 'Free intro call',
    ctaSecondary: 'See work',
    statsLabel: 'Highlights',
    stats: [
      { label: 'Lead time', value: '7–14 days' },
      { label: 'Focus', value: 'Web · App · Brand' },
      { label: 'Goal', value: 'More leads' },
    ],
  },
  showcase: {
    kicker: 'Preview',
    title: 'Web, print, branding & app — visible at a glance',
    captions: { web: 'Website', print: 'Flyer / print', app: 'App', brand: 'Branding / logo' },
    projectAlt: {
      web: 'Website example',
      print: 'Flyer example',
      app: 'App example',
      brand: 'Example overview: brand marks and logo variations',
    },
  },
  services: {
    title: 'Services',
    subtitle: 'Everything you need to look professional online and win inquiries.',
    items: [
      {
        title: 'Landing pages',
        text: 'Great for ads, offers and launches — clear message, strong CTAs, solid conversion.',
        bullets: ['Copy structure & sections', 'Fast (Core Web Vitals)', 'Tracking-ready (GA/Pixel)'],
      },
      {
        title: 'Business websites',
        text: 'Credible, modern and mobile-first — build trust and get found.',
        bullets: ['SEO basics', 'Contact/WhatsApp/booking', 'Multilingual possible'],
      },
      {
        title: 'Logo & brand marks',
        text: 'Wordmark, symbol or combo — clear, scalable, aligned with web and print.',
        bullets: ['SVG & PNG (web, social, print)', 'Variants (light/dark, icon)', 'Colours & short brand rules'],
      },
      {
        title: 'Apps, web apps & cloud',
        text: 'From MVP to product — iterate quickly, scale cleanly, strong UX.',
        bullets: ['Prototype → MVP → release', 'Login, payments, admin', 'Cloud hosting & servers'],
      },
    ],
    addonsTitle: 'Add-ons',
    addonsSubtitle: 'Optional when you want everything from one partner.',
    addons: [
      {
        title: 'Flyer & print design',
        text: 'Professional flyers/cards matching your site — consistent brand touchpoints.',
        bullets: ['Modern layout', 'Print-ready file (PDF)'],
      },
      {
        title: 'Cloud hosting setup',
        text: 'Get your site live: deployment, SSL, performance and a clean handover.',
        bullets: ['Hosting setup & deployment', 'Domain/SSL support'],
      },
    ],
  },
  testimonials: {
    title: 'References & quotes',
    subtitle: 'Trust comes from outcomes.',
    exampleNote: 'Example',
    items: [
      {
        quote:
          'The new site clearly brings more inquiries — and finally looks as professional as our service.',
        name: 'Alex M.',
        role: 'Service business, Vienna',
      },
      {
        quote: 'Fast delivery, clean execution. Exactly what we needed for launch.',
        name: 'S. Kaya',
        role: 'Food & events',
      },
      {
        quote: 'From MVP to live: pragmatic and technically solid — great for how we grow.',
        name: 'Team lead',
        role: 'Early-stage startup',
      },
    ],
    logosTitle: 'Selected clients & partners',
  },
  pricing: {
    title: 'Packages & guide prices',
    subtitle:
      'Transparent orientation — after the intro call you get a fixed quote. All prices plus VAT.',
    footnote: 'Custom scope (e.g. shop, booking, multilingual) quoted separately.',
    cta: 'Request a quote',
    tiers: [
      {
        name: 'Landing page',
        price: 'from €1,490',
        note: 'Ideal for ads & launches',
        bullets: ['1 page, conversion structure', 'Mobile-first, fast', 'Tracking prepared'],
      },
      {
        name: 'Business website',
        price: 'from €2,900',
        note: 'Multi-page, SEO basics',
        bullets: ['Typically 5–8 pages', 'Contact/booking/WhatsApp', 'Performance & care notes'],
        highlighted: true,
      },
      {
        name: 'Web app / MVP',
        price: 'on request',
        note: 'Scope in a 15–20 min call',
        bullets: ['Prototype & scope', 'Auth, payments optional', 'Roadmap to release'],
      },
    ],
  },
  caseStudy: {
    sectionKicker: 'Case study',
    title: 'More bookings for a catering team',
    labels: { problem: 'Situation', solution: 'Approach', outcome: 'Outcome' },
    problem:
      'Leads lived in WhatsApp and notes — the old site felt dated and was awkward on phones.',
    solution:
      'A clear business site with menu highlights, trust section and strong contact CTA; plus a print-ready flyer with QR to the menu.',
    outcome: 'Fewer back-and-forth messages, cleaner leads, consistent brand online and on-site.',
    tag1: 'Web',
    tag2: 'Print',
  },
  tech: {
    title: 'Tech & quality',
    subtitle: 'A modern baseline for speed, SEO signals and maintainable code.',
    items: [
      'Next.js (React)',
      'Semantic HTML & performance',
      'Clean CSS, responsive layout',
      'Git-based development',
      'Deployment & SSL',
      'Accessibility basics',
    ],
  },
  projects: {
    title: 'Selected projects',
    subtitle: 'Short descriptions for the examples above.',
    items: [
      {
        tags: ['Website', 'Speed'],
        title: 'Business site for a service provider',
        text: 'Modern design, clear offers, optimised for mobile leads.',
        meta: ['Design', 'SEO', 'Conversion'],
      },
      {
        tags: ['Flyer', 'Print'],
        title: 'Flyers & menus',
        text: 'Eye-catching print templates for food & events — print-ready, on-brand.',
        meta: ['Layout', 'PDF', 'QR & contact'],
      },
      {
        tags: ['App', 'MVP'],
        title: 'Mobile app MVP',
        text: 'Fast prototype, clean architecture, ready to iterate.',
        meta: ['UI', 'Auth', 'Release'],
      },
    ],
    cta: 'Your project here',
  },
  process: {
    title: 'How it works',
    subtitle: 'Clear process, fast results. You get updates; we decide together.',
    steps: [
      {
        num: '1',
        title: 'Intro call (15–20 min)',
        text: 'Goals, audience, offer. You get a concise mini concept afterwards.',
      },
      {
        num: '2',
        title: 'Design & structure',
        text: 'Layout, copy structure, sections — align quickly, implement directly.',
      },
      {
        num: '3',
        title: 'Build & launch',
        text: 'Clean code, fast site, hosting/domain setup — then go live.',
      },
    ],
  },
  faq: {
    title: 'FAQ',
    subtitle: 'Common questions — short answers.',
    items: [
      {
        q: 'How fast can you deliver?',
        a: 'Landing pages often 7–10 days, business sites 10–14 days. Apps depend on scope.',
      },
      {
        q: 'Do you handle copy & imagery?',
        a: 'I can deliver copy structure and drafts. Imagery with your assets or stock/AI as agreed.',
      },
      {
        q: 'What does it cost?',
        a: 'Depends on scope. After the intro call you get a clear fixed quote or package.',
      },
    ],
  },
  contact: {
    title: 'Request a project',
    subtitle: 'Send a short brief — I reply quickly with next steps.',
    emailKicker: 'Email',
    emailHint: 'Tap to write',
    meetingKicker: 'Meeting',
    meetingValue: '15–20 minutes',
    meetingHint: 'Book an online call',
    form: {
      name: 'Name',
      email: 'Email',
      service: 'What do you need?',
      message: 'Short brief',
      messagePh: 'Goal, content, deadline — a few sentences are enough.',
      submit: 'Send request',
      fineprint:
        'Your request is stored and visible in the admin area. If configured, we also receive a server email (Resend).',
      sending: 'Sending…',
      success: 'Thanks — we will get back to you soon.',
      error: 'Send failed. Please email us directly.',
      serviceOptions: [
        'Landing page',
        'Business website',
        'Logo & brand',
        'Web app',
        'Android app',
        'Not sure yet',
      ],
    },
  },
  footer: {
    rights: 'All rights reserved.',
    top: 'Back to top',
    contact: 'Contact',
    impressum: 'Legal notice',
    privacy: 'Privacy',
    legalNote: 'Legal pages are provided in German; add counsel-approved English if needed.',
  },
};
