import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "@radix-ui/react-icons",
      "recharts",
    ],
  },
  async redirects() {
    return [
      { source: "/portal", destination: "/rev/overview", permanent: true },
      { source: "/portal/:path*", destination: "/rev/overview", permanent: true },
    ];
  },
};

export default nextConfig;
