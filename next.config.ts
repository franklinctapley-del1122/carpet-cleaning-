import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Keep URL behavior consistent with sitemap.xml and canonical tags.
  trailingSlash: true,
};

export default nextConfig;
