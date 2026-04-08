import Image from 'next/image';
import type { HomeMessages, Locale } from '@/lib/messages';
import { getMessages } from '@/lib/messages';
import type { ClientLogo } from '@/lib/client-logos-store';
import type { SiteContact } from '@/lib/site-contact';
import { phoneToTelHref } from '@/lib/site-contact';
import { siteConfig } from '@/lib/site-config';
import { ContactForm } from '@/components/ContactForm';

const year = new Date().getFullYear();

export function HomePageView({
  locale,
  pricing: pricingProp,
  clientLogos = [],
  contact: contactProp,
}: {
  locale: Locale;
  pricing?: HomeMessages['pricing'];
  clientLogos?: ClientLogo[];
  contact?: SiteContact;
}) {
  const m = getMessages(locale);
  const pricing = pricingProp ?? m.pricing;
  const contact = contactProp ?? { email: siteConfig.email, phone: '' };
  const phoneHref = phoneToTelHref(contact.phone);
  const base = locale === 'en' ? '/en' : '';
  const h = (id: string) => `${base}#${id}`;

  return (
    <>
      <a className="skip-link" href={`${base}#main`}>
        {m.skip}
      </a>

      <header className="header">
        <div className="container header__inner">
          <a className="brand brand--lockup" href={h('top')} aria-label={siteConfig.brand}>
            <Image
              className="brand__logo"
              src="/assets/logos/cleancode-logo.png"
              width={1024}
              height={1024}
              alt=""
              decoding="async"
              priority
            />
          </a>

          <nav className="nav" aria-label={locale === 'de' ? 'Hauptnavigation' : 'Primary navigation'}>
            <button className="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-menu">
              <span className="nav__toggleLines" aria-hidden="true" />
              <span className="sr-only">{locale === 'de' ? 'Menü öffnen' : 'Open menu'}</span>
            </button>
            <div id="nav-menu" className="nav__menu">
              <a className="nav__link" href={h('leistungen')}>
                {m.nav.services}
              </a>
              <a className="nav__link" href={h('showcase')}>
                {m.nav.showcase}
              </a>
              <a className="nav__link" href={h('referenzen')}>
                {m.nav.refs}
              </a>
              <a className="nav__link" href={h('preise')}>
                {m.nav.pricing}
              </a>
              <a className="nav__link" href={h('projekte')}>
                {m.nav.projects}
              </a>
              <a className="nav__link" href={h('case-study')}>
                {m.nav.caseStudy}
              </a>
              <a className="nav__link" href={h('ablauf')}>
                {m.nav.process}
              </a>
              <a className="nav__link" href={h('faq')}>
                {m.nav.faq}
              </a>
              <a className="nav__link nav__link--lang" href={m.lang.otherPath}>
                {m.lang.switchTo}
              </a>
              <a className="nav__cta" href={h('kontakt')}>
                {m.nav.cta}
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="top" className="hero" data-animate>
          <div className="heroFx" aria-hidden="true">
            <div className="aurora aurora--a" />
            <div className="aurora aurora--b" />
            <div className="aurora aurora--c" />
            <div className="streak" />
          </div>
          <div className="container hero__inner">
            <div className="hero__content">
              <p className="pill">
                <span className="pill__dot" aria-hidden="true" />
                {m.hero.pill}
              </p>
              <h1 className="hero__title">
                <span className="accent accent--blue">{m.hero.titleWebsites}</span> {m.hero.titleAnd}{' '}
                <span className="accent accent--violet">{m.hero.titleApps}</span>
                <span className="hero__titleRest">{m.hero.titleRest}</span>
              </h1>
              <p className="hero__subtitle">{m.hero.subtitle}</p>

              <div className="hero__chips" aria-label={m.hero.chipsLabel}>
                {m.hero.chips.map((c, i) => (
                  <span key={c} className={i === m.hero.chips.length - 1 ? 'chip chip--soft' : 'chip'}>
                    {c}
                  </span>
                ))}
              </div>
              <div className="hero__actions">
                <a className="btn btn--primary" href={h('kontakt')}>
                  {m.hero.ctaPrimary}
                </a>
                <a className="btn btn--ghost" href={h('showcase')}>
                  {m.hero.ctaSecondary}
                </a>
              </div>

              <dl className="hero__stats" aria-label={m.hero.statsLabel}>
                {m.hero.stats.map((s) => (
                  <div key={s.label} className="stat">
                    <dt className="stat__label">{s.label}</dt>
                    <dd className="stat__value">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="hero__visual hero__visual--photo">
              <Image
                className="hero__art"
                src="/assets/projects/hero-uiux.png"
                width={838}
                height={670}
                alt="UI/UX Design: Smartphone mit App-Oberflächen"
                decoding="async"
                priority
              />
            </div>
          </div>
        </section>

        <section id="showcase" className="showcase" data-animate aria-label={m.showcase.title}>
          <div className="container">
            <p className="showcase__kicker">{m.showcase.kicker}</p>
            <h2 className="showcase__title">{m.showcase.title}</h2>
            <div className="showcase__grid showcase__grid--4">
              <a className="showcase__card" href={h('projekte')}>
                <div className="showcase__media showcase__media--brand">
                  <Image
                    src="/assets/projects/showcase-client-logos.png"
                    width={1200}
                    height={900}
                    alt={m.showcase.projectAlt.brand}
                    className="showcase__brandImg"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <span className="showcase__caption">{m.showcase.captions.brand}</span>
              </a>
              <a className="showcase__card" href={h('projekte')}>
                <div className="showcase__media">
                  <Image
                    src="/assets/projects/moto-food-delivery.png"
                    width={1200}
                    height={800}
                    alt={m.showcase.projectAlt.web}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <span className="showcase__caption">{m.showcase.captions.web}</span>
              </a>
              <a className="showcase__card" href={h('projekte')}>
                <div className="showcase__media">
                  <Image
                    src="/assets/projects/flyer-catering.png"
                    width={731}
                    height={1024}
                    alt={m.showcase.projectAlt.print}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <span className="showcase__caption">{m.showcase.captions.print}</span>
              </a>
              <a className="showcase__card" href={h('projekte')}>
                <div className="showcase__media">
                  <Image
                    src="/assets/projects/foodgo-app.png"
                    width={1200}
                    height={800}
                    alt={m.showcase.projectAlt.app}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <span className="showcase__caption">{m.showcase.captions.app}</span>
              </a>
            </div>
          </div>
        </section>

        <div className="waveDivider" aria-hidden="true">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,64 C160,96 320,96 480,64 C640,32 800,32 960,64 C1120,96 1280,96 1440,64 L1440,120 L0,120 Z" />
          </svg>
        </div>

        <section id="leistungen" className="section" data-animate>
          <div className="container">
            <div className="section__head">
              <h2 className="section__title">{m.services.title}</h2>
              <p className="section__subtitle">{m.services.subtitle}</p>
            </div>

            <div className="grid grid--4">
              {m.services.items.map((f) => (
                <article key={f.title} className="feature">
                  <h3 className="feature__title">{f.title}</h3>
                  <p className="feature__text">{f.text}</p>
                  <ul className="list">
                    {f.bullets.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="section__head mt-28">
              <h3 className="section__title" style={{ fontSize: 20 }}>
                {m.services.addonsTitle}
              </h3>
              <p className="section__subtitle">{m.services.addonsSubtitle}</p>
            </div>

            <div className="grid grid--2">
              {m.services.addons.map((f) => (
                <article key={f.title} className="feature">
                  <h3 className="feature__title">{f.title}</h3>
                  <p className="feature__text">{f.text}</p>
                  <ul className="list">
                    {f.bullets.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="referenzen" className="section section--alt" data-animate>
          <div className="container">
            <div className="section__head">
              <h2 className="section__title">{m.testimonials.title}</h2>
              <p className="section__subtitle">{m.testimonials.subtitle}</p>
            </div>
            <div className="grid grid--3">
              {m.testimonials.items.map((t) => (
                <article key={t.name} className="feature testimonial">
                  <p className="testimonial__quote">&ldquo;{t.quote}&rdquo;</p>
                  <p className="testimonial__meta">
                    <strong>{t.name}</strong>
                    <span className="testimonial__role"> — {t.role}</span>
                  </p>
                  <span className="tag tag--soft">{m.testimonials.exampleNote}</span>
                </article>
              ))}
            </div>
            <p className="section__subtitle logoStrip__hint">{m.testimonials.logosTitle}</p>
            <div className="logoStrip" aria-hidden={clientLogos.length === 0}>
              {clientLogos.length > 0
                ? clientLogos.map((c, idx) => (
                    <figure key={`${c.src}-${idx}`} className="logoStrip__item">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="logoStrip__img" src={c.src} alt="" loading="lazy" decoding="async" />
                      <figcaption className="logoStrip__caption">{c.name}</figcaption>
                    </figure>
                  ))
                : ['A', 'B', 'C', 'D', 'E'].map((x) => (
                    <span key={x} className="logoStrip__fake">
                      {x}
                    </span>
                  ))}
            </div>
          </div>
        </section>

        <section id="preise" className="section" data-animate>
          <div className="container">
            <div className="section__head">
              <h2 className="section__title">{pricing.title}</h2>
              <p className="section__subtitle">{pricing.subtitle}</p>
            </div>
            <div className="grid grid--3">
              {pricing.tiers.map((tier) => (
                <article
                  key={tier.name}
                  className={`pricingCard feature${tier.highlighted ? ' pricingCard--highlight' : ''}`}
                >
                  <h3 className="feature__title">{tier.name}</h3>
                  <p className="pricingCard__price">{tier.price}</p>
                  <p className="feature__text">{tier.note}</p>
                  <ul className="list">
                    {tier.bullets.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="fineprint center" style={{ marginTop: 18 }}>
              {pricing.footnote}
            </p>
            <div className="center" style={{ marginTop: 28 }}>
              <a className="btn btn--primary" href={h('kontakt')}>
                {pricing.cta}
              </a>
            </div>
          </div>
        </section>

        <section id="case-study" className="section section--alt" data-animate>
          <div className="container">
            <p className="showcase__kicker">{m.caseStudy.sectionKicker}</p>
            <div className="section__head">
              <h2 className="section__title">{m.caseStudy.title}</h2>
              <div className="project__top">
                <span className="tag">{m.caseStudy.tag1}</span>
                <span className="tag tag--soft">{m.caseStudy.tag2}</span>
              </div>
            </div>
            <div className="grid grid--3 caseStudyGrid">
              <article className="feature">
                <h3 className="feature__title">{m.caseStudy.labels.problem}</h3>
                <p className="feature__text">{m.caseStudy.problem}</p>
              </article>
              <article className="feature">
                <h3 className="feature__title">{m.caseStudy.labels.solution}</h3>
                <p className="feature__text">{m.caseStudy.solution}</p>
              </article>
              <article className="feature">
                <h3 className="feature__title">{m.caseStudy.labels.outcome}</h3>
                <p className="feature__text">{m.caseStudy.outcome}</p>
              </article>
            </div>
            <div className="center mt-28">
              <a className="btn btn--primary" href={h('kontakt')}>
                {m.nav.cta}
              </a>
            </div>
          </div>
        </section>

        <section id="tech-stack" className="section" data-animate>
          <div className="container">
            <div className="section__head">
              <h2 className="section__title">{m.tech.title}</h2>
              <p className="section__subtitle">{m.tech.subtitle}</p>
            </div>
            <div className="techChips">
              {m.tech.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="projekte" className="section section--alt" data-animate>
          <div className="container">
            <div className="section__head">
              <h2 className="section__title">{m.projects.title}</h2>
              <p className="section__subtitle">{m.projects.subtitle}</p>
            </div>

            <div className="grid grid--3">
              {m.projects.items.map((p) => (
                <article key={p.title} className="project">
                  <div className="project__top">
                    <span className="tag">{p.tags[0]}</span>
                    <span className="tag tag--soft">{p.tags[1]}</span>
                  </div>
                  <h3 className="project__title">{p.title}</h3>
                  <p className="project__text">{p.text}</p>
                  <div className="project__meta">
                    {p.meta.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="center mt-28">
              <a className="btn btn--ghost" href={h('kontakt')}>
                {m.projects.cta}
              </a>
            </div>
          </div>
        </section>

        <section id="ablauf" className="section" data-animate>
          <div className="container">
            <div className="section__head">
              <h2 className="section__title">{m.process.title}</h2>
              <p className="section__subtitle">{m.process.subtitle}</p>
            </div>

            <ol className="steps">
              {m.process.steps.map((s) => (
                <li key={s.num} className="step">
                  <div className="step__num">{s.num}</div>
                  <div className="step__body">
                    <h3 className="step__title">{s.title}</h3>
                    <p className="step__text">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="section section--alt" data-animate>
          <div className="container">
            <div className="section__head">
              <h2 className="section__title">{m.faq.title}</h2>
              <p className="section__subtitle">{m.faq.subtitle}</p>
            </div>

            <div className="faq">
              {m.faq.items.map((item) => (
                <details key={item.q} className="qa">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="kontakt" className="section contact" data-animate>
          <div className="container">
            <div className="contact__grid">
              <div>
                <h2 className="section__title">{m.contact.title}</h2>
                <p className="section__subtitle">{m.contact.subtitle}</p>

                <div className="contactCards">
                  <a className="contactCard" href={`mailto:${contact.email}`}>
                    <span className="contactCard__kicker">{m.contact.emailKicker}</span>
                    <span className="contactCard__value">{contact.email}</span>
                    <span className="contactCard__hint">{m.contact.emailHint}</span>
                  </a>
                  <a
                    className="contactCard"
                    href={siteConfig.meetingUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="contactCard__kicker">{m.contact.meetingKicker}</span>
                    <span className="contactCard__value">{m.contact.meetingValue}</span>
                    <span className="contactCard__hint">{m.contact.meetingHint}</span>
                  </a>
                  {contact.phone && phoneHref !== '#' ? (
                    <a className="contactCard" href={phoneHref}>
                      <span className="contactCard__kicker">Telefon</span>
                      <span className="contactCard__value">{contact.phone}</span>
                      <span className="contactCard__hint">Direkt anrufen</span>
                    </a>
                  ) : null}
                </div>
              </div>

              <ContactForm locale={locale} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <div>
            <a className="brand brand--lockup brand--lockupSmall" href={h('top')} aria-label={siteConfig.brand}>
              <Image
                className="brand__logo"
                src="/assets/logos/cleancode-logo.png"
                width={1024}
                height={1024}
                alt=""
                decoding="async"
              />
            </a>
            <p className="footer__text">
              © {year} {m.footer.rights}
            </p>
            {m.footer.legalNote ? (
              <p className="footer__text" style={{ maxWidth: '48ch' }}>
                {m.footer.legalNote}
              </p>
            ) : null}
          </div>
          <div className="footer__right">
            <a className="footer__link" href={h('top')}>
              {m.footer.top}
            </a>
            <a className="footer__link" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <a className="footer__link" href="/impressum">
              {m.footer.impressum}
            </a>
            <a className="footer__link" href="/datenschutz">
              {m.footer.privacy}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
