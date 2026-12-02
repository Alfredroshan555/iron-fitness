import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Tree-shake the icon package down to what the page imports.
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
