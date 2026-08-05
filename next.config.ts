import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // All images are served locally from /public
    unoptimized: false,
  },
};

export default nextConfig;
