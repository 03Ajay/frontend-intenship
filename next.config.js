/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // ESLint v9 has breaking changes incompatible with Next.js 14's eslint-config-next.
    // Linting can be run independently via `npm run lint`.
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },
};

module.exports = nextConfig;
