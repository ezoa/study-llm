// next.config.js
const withNextIntl = require('next-intl/plugin')();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  reactStrictMode: true,
  staticPageGenerationTimeout: 120,
  images: {
    domains: ["minio.baracah.com"],
    remotePatterns: [
      {
        protocol: "http" || "https",
        hostname: "*",
      },
      {
        protocol: "https",
        hostname: "dev.baracah.com",
        port: "9000",
        pathname: "/propconnect/**",
      },
    ],
  },
  compiler: {
    styledComponents: true,
    styledJsx: true,
  },
};

module.exports = withNextIntl(nextConfig);