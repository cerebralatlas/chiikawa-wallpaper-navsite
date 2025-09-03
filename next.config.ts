import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images4.alphacoders.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.chiikawa.net',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.twitter.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.line.me',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
