import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Tree-shake the heavy 3D / icon packages down to what the page imports.
  experimental: {
    optimizePackageImports: ["lucide-react", "@react-three/drei", "three"],
  },
};

export default nextConfig;
