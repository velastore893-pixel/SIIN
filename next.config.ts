import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: [
        'localhost:3000',
        'siinofficiel.shop',
        'www.siinofficiel.shop',
      ],
      bodySizeLimit: '100mb',
    },
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
