import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@milo/ui"],
  reactCompiler: true,
};

export default nextConfig;
