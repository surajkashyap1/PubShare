import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@pubshare/ui", "@pubshare/contracts"]
};

export default nextConfig;

