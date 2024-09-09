/** @type {import('next').NextConfig} */

module.exports = {
  httpAgentOptions: {
    keepAlive: false,
  },
  experimental: {
    webpackBuildWorker: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s3-us-west-2.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "ms-api.via-trm-staging.com",
      },
      {
        protocol: "https",
        hostname: "ms-api.via-trm.com",
      },
    ],
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
};
