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
  onError: ({err, req, res, next}:any) => {
    if (err) {
      console.error("Error:", err);
      res.status(500).send("Internal Server Error " + JSON.stringify(err));
    } else {
      next(err); // Pass the error to the next handler
    }
  },
  webpack(config:any) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
};
