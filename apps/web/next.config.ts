import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@strata/shared'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
