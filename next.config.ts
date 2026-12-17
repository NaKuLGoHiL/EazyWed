import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Keep old Wix URLs working (and their search ranking) after the switch.
  async redirects() {
    return [
      { source: "/blank", destination: "/pricing", permanent: true },
      { source: "/contactus", destination: "/contact", permanent: true },
      { source: "/contactus-1", destination: "/register", permanent: true },
      { source: "/terms-and-conditons", destination: "/terms-and-conditions", permanent: true },
    ];
  },
};

export default nextConfig;
