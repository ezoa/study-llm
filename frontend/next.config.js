// next.config.js

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  reactStrictMode: true,
  staticPageGenerationTimeout: 120,
  images: {
    domains: ["baracah.ddns.net"],
    remotePatterns: [
      {
        protocol: "http" || "https",
        hostname: "*",
      },
      {
        protocol: "http",
        hostname: "baracah.ddns.net",
        port: "9000",
        pathname: "/propconnect/**",
      },
    ],
  },

  // async redirects() {
  //   return [
  //     {
  //       source: '/dashboard-add-property',
  //       destination: '/dashboard-add-property',
  //       permanent: true,
  //     },
  //   ]
  // }
  // eslint: {
  //   ignoreDuringBuilds: true,
  // },
};

module.exports = nextConfig;
