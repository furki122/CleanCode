import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /** LibSQL/Turso: sonst kann der Client im Server-Bundle brechen → 500 auf /admin */
  serverExternalPackages: ['@libsql/client', 'libsql'],
};

export default nextConfig;
