import { getSiteContact, phoneToTelHref } from '@/lib/site-contact';
import { siteConfig } from '@/lib/site-config';

export async function JsonLd() {
  const contact = await getSiteContact();
  const tel = phoneToTelHref(contact.phone);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.org.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/assets/logos/cleancode-logo.png`,
    email: contact.email,
    ...(contact.phone && tel !== '#' ? { telephone: contact.phone } : {}),
    address: {
      '@type': 'PostalAddress',
      addressCountry: siteConfig.org.addressCountry,
    },
    sameAs: [] as string[],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
