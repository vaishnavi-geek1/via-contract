/** @type {import('next').NextConfig} */

module.exports = {
  basePath: "/contracts",
  
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"]
    });

    return config;
  }
};