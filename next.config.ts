import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typedRoutes: true, // a link to a page that does not exist fails the build
  poweredByHeader: false,
  // Keeps `next dev` from writing its own AGENTS.md into the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Pictures are prepared by scripts/pictures.ts, so nothing has to be resized while someone waits.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // Their names change with their content.
        source: '/img/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

export default nextConfig;
