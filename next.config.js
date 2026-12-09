/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  compress: true,
  poweredByHeader: false,
  async redirects() {
    // The redesign was previewed under /new. Anything still pointing there lands on the live page.
    return [
      { source: '/new', destination: '/', permanent: true },
      { source: '/new/:path*', destination: '/:path*', permanent: true },
      { source: '/work/uscellular-activations', destination: '/work/uscellular-psa', permanent: true },
    ];
  },
};

module.exports = nextConfig;
