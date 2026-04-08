'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AdminLogoutButton } from '@/components/AdminLogoutButton';
import { siteConfig } from '@/lib/site-config';

const nav = [
  { href: '/admin', label: 'Übersicht', match: (p: string) => p === '/admin' || p === '/admin/' },
  { href: '/admin/contact', label: 'Kontakt & Footer', match: (p: string) => p.startsWith('/admin/contact') },
  { href: '/admin/contacts', label: 'Kontakte', match: (p: string) => p.startsWith('/admin/contacts') },
  { href: '/admin/clients', label: 'Kundenlogos', match: (p: string) => p.startsWith('/admin/clients') },
  { href: '/admin/pricing', label: 'Preise', match: (p: string) => p.startsWith('/admin/pricing') },
  { href: '/admin/users', label: 'Benutzer', match: (p: string) => p.startsWith('/admin/users') },
];

export function AdminSidebar() {
  const pathname = usePathname() || '';

  return (
    <aside className="adminPanel__aside">
      <div className="adminPanel__brand">
        <Link href="/admin" className="adminPanel__brandLink">
          <span className="adminPanel__brandMark">
            <img src="/assets/logos/cleancode-logo.png" alt="" width={32} height={32} decoding="async" />
          </span>
          <span className="adminPanel__brandText">
            <span className="adminPanel__brandName">{siteConfig.brand}</span>
            <span className="adminPanel__brandSub">Admin</span>
          </span>
        </Link>
      </div>

      <nav className="adminNav" aria-label="Administration">
        {nav.map((item) => {
          const active = item.match(pathname);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`adminNav__link${active ? ' adminNav__link--active' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="adminPanel__asideFoot">
        <AdminLogoutButton />
        <a className="adminPanel__siteLink" href="/">
          Zur Website
        </a>
      </div>
    </aside>
  );
}
