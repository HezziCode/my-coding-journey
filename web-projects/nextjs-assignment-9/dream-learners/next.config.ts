/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "imgproxy.gamma.app",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "https://imgproxy.gamma.app/resize/quality:80/resizing_type:fit/width:1200/https://cdn.gamma.app/ib5crzer0fscxxu/generated-images/lk13u41j1X7PJmuGbE47A.jpg",
        port: "",
        pathname: "/**",
      },
    ],
  },
}

module.exports = nextConfig

