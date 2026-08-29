// next.config.js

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
        hostname: "minio.baracah.com",
        pathname: "/propconnect/**",
      },
    ],
  },
  compiler: {
    styledComponents: true,
    styledJsx: true,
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
