import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hostinger build: don't fail the deployment on TypeScript errors.
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
