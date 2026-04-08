'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function AnalyticsBeacon() {
  const pathname = usePathname() ?? '';

  useEffect(() => {
    if (pathname.startsWith('/admin')) return;
    fetch('/api/analytics', {
      method: 'POST',
      credentials: 'same-origin',
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}
