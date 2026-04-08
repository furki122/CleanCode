import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { headers } from 'next/headers';
import Script from 'next/script';
import { AnalyticsBeacon } from '@/components/AnalyticsBeacon';
import { ClientEffects } from '@/components/ClientEffects';
import { CookieAndGa } from '@/components/CookieAndGa';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/site-config';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  weight: ['600', '700'],
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

let metadataBase: URL;
try {
  metadataBase = new URL(siteConfig.url);
} catch {
  metadataBase = new URL('https://cleancode.at');
}

const ogImage = `${siteConfig.url}/assets/logos/cleancode-logo.png`;

export const metadata: Metadata = {
  metadataBase,
  title: 'CleanCode — Websites & Apps, die verkaufen',
  description:
    'CleanCode entwickelt moderne Websites & Apps, die schnell laden, gut aussehen und Kunden bringen. Landingpages, Business-Websites, Logos, Web-Apps, Android-Apps.',
  alternates: {
    canonical: '/',
    languages: { de: '/', 'en-US': '/en' },
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: siteConfig.url,
    title: 'CleanCode — Websites & Apps, die verkaufen',
    description:
      'Moderne Websites & Apps mit Fokus auf Performance, Design und Conversion.',
    images: [{ url: ogImage, width: 1200, height: 630, alt: 'CleanCode' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CleanCode — Websites & Apps, die verkaufen',
    description:
      'Moderne Websites & Apps mit Fokus auf Performance, Design und Conversion.',
    images: [ogImage],
  },
  icons: {
    icon: [{ url: '/assets/logos/cleancode-logo.png', sizes: 'any' }],
    apple: '/assets/logos/cleancode-logo.png',
  },
  other: { 'theme-color': '#ffffff' },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const h = await headers();
  const pathname = h.get('x-pathname') ?? '';
  const lang = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'de';

  return (
    <html lang={lang} suppressHydrationWarning>
      <body
        className={`theme-cc ${inter.variable} ${spaceGrotesk.variable}`}
        suppressHydrationWarning
      >
        <JsonLd />
        {siteConfig.plausibleDomain ? (
          <Script
            src="https://plausible.io/js/script.js"
            data-domain={siteConfig.plausibleDomain}
            strategy="afterInteractive"
          />
        ) : null}
        <CookieAndGa />
        <AnalyticsBeacon />
        <ClientEffects />
        {children}
      </body>
    </html>
  );
}
