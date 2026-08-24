import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/ComidaCallejera',
  assetPrefix: '/ComidaCallejera',
};

export default nextConfig;
