import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Fotos subidas desde el panel (Vercel Blob).
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  experimental: {
    serverActions: { bodySizeLimit: "5mb" },
  },
};

export default nextConfig;
