import type { NextConfig } from 'next';

const nextConfig: NextConfig = process.env.PANCHVED_NETLIFY_BUILD === '1'
  ? {
      typescript: { tsconfigPath: 'tsconfig.next.json' },
      turbopack: { root: process.cwd() },
      outputFileTracingRoot: process.cwd(),
      async headers() {
        return [
          { source: '/panchveda-hero-audio.mp4', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
          { source: '/panchveda-hero-poster.jpg', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
        ];
      },
    }
  : {};

export default nextConfig;
