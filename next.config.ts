import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  // eslint: {
  //   // ignore eslint in Production
  //   // ignoreDuringBuilds: true,
  // },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/dvnprk8f8/**',
        search: '',
      },
    ],
    unoptimized: process.env.NODE_ENV === 'development',
  },
};

export default nextConfig;
