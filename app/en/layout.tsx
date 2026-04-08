import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CleanCode — Websites & apps that sell',
  description:
    'CleanCode builds modern websites and apps that load fast, look sharp and bring leads. Landing pages, business sites, logos, web apps, Android apps.',
  openGraph: {
    locale: 'en_US',
    title: 'CleanCode — Websites & apps that sell',
    description: 'Modern web & apps with a focus on performance, design and conversion.',
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return children;
}
