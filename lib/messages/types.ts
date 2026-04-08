export type Locale = 'de' | 'en';

export interface ServiceItem {
  title: string;
  text: string;
  bullets: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface PricingTier {
  name: string;
  price: string;
  note: string;
  bullets: string[];
  highlighted?: boolean;
}

export interface HomeMessages {
  nav: {
    services: string;
    showcase: string;
    refs: string;
    pricing: string;
    projects: string;
    caseStudy: string;
    process: string;
    faq: string;
    contact: string;
    cta: string;
  };
  lang: { switchTo: string; otherLocale: Locale; otherPath: string };
  skip: string;
  hero: {
    pill: string;
    titleWebsites: string;
    titleAnd: string;
    titleApps: string;
    titleRest: string;
    subtitle: string;
    chipsLabel: string;
    chips: string[];
    ctaPrimary: string;
    ctaSecondary: string;
    statsLabel: string;
    stats: { label: string; value: string }[];
  };
  showcase: {
    kicker: string;
    title: string;
    captions: { web: string; print: string; app: string; brand: string };
    projectAlt: { web: string; print: string; app: string; brand: string };
  };
  services: {
    title: string;
    subtitle: string;
    items: ServiceItem[];
    addonsTitle: string;
    addonsSubtitle: string;
    addons: ServiceItem[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    exampleNote: string;
    items: Testimonial[];
    logosTitle: string;
  };
  pricing: {
    title: string;
    subtitle: string;
    footnote: string;
    cta: string;
    tiers: PricingTier[];
  };
  caseStudy: {
    sectionKicker: string;
    title: string;
    labels: { problem: string; solution: string; outcome: string };
    problem: string;
    solution: string;
    outcome: string;
    tag1: string;
    tag2: string;
  };
  tech: {
    title: string;
    subtitle: string;
    items: string[];
  };
  projects: {
    title: string;
    subtitle: string;
    items: { tags: [string, string]; title: string; text: string; meta: string[] }[];
    cta: string;
  };
  process: {
    title: string;
    subtitle: string;
    steps: { num: string; title: string; text: string }[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    emailKicker: string;
    emailHint: string;
    meetingKicker: string;
    meetingValue: string;
    meetingHint: string;
    form: {
      name: string;
      email: string;
      service: string;
      message: string;
      messagePh: string;
      submit: string;
      fineprint: string;
      sending: string;
      success: string;
      error: string;
      serviceOptions: string[];
    };
  };
  footer: {
    rights: string;
    top: string;
    contact: string;
    impressum: string;
    privacy: string;
    legalNote?: string;
  };
}
