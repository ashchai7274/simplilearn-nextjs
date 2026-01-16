import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    turbo: false,
  },
  reactCompiler: true,
};

export default nextConfig;
