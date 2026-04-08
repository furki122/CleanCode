import { HomePageView } from '@/components/HomePageView';
import { getClientLogos } from '@/lib/client-logos-store';
import { getPricingForLocale } from '@/lib/pricing-store';
import { getSiteContact } from '@/lib/site-contact';

export default async function Page() {
  const [pricing, clientLogos, contact] = await Promise.all([
    getPricingForLocale('de'),
    getClientLogos(),
    getSiteContact(),
  ]);
  return <HomePageView locale="de" pricing={pricing} clientLogos={clientLogos} contact={contact} />;
}
