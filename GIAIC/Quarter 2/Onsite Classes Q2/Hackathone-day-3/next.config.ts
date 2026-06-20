import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true, // Enables React strict mode
  swcMinify: true, // Uses SWC for faster builds and smaller bundle sizes
  images: {
    domains: ["cdn.example.com", "images.unsplash.com"], // Allowed third-party image domains
  },
  env: {
    NEXT_PUBLIC_API_URL: "https://api.example.com", // Custom environment variable
  },
  typescript: {
    ignoreBuildErrors: false, // Ensure build fails on TypeScript errors
  },
  eslint: {
    ignoreDuringBuilds: true, // Ignore ESLint errors during production builds
  },
};

export default nextConfig;
