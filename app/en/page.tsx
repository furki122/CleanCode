import { HomePageView } from '@/components/HomePageView';
import { getClientLogos } from '@/lib/client-logos-store';
import { getPricingForLocale } from '@/lib/pricing-store';
import { getSiteContact } from '@/lib/site-contact';

export default async function EnHomePage() {
  const [pricing, clientLogos, contact] = await Promise.all([
    getPricingForLocale('en'),
    getClientLogos(),
    getSiteContact(),
  ]);
  return <HomePageView locale="en" pricing={pricing} clientLogos={clientLogos} contact={contact} />;
}
