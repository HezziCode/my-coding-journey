import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {},
  experimental: {
    useLightningcss: false,
  },
};

export default nextConfig;
