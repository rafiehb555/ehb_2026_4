/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [
      // R2 public CDN for uploaded product images, rider docs, etc.
      { protocol: 'https', hostname: 'cdn.ehb.world' },
      // R2 direct (fallback if cdn.ehb.world isn't reachable for some reason)
      { protocol: 'https', hostname: '*.r2.cloudflarestorage.com' },
    ],
  },
};

module.exports = nextConfig;
