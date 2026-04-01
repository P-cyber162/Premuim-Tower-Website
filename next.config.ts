import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  serverExternalPackages: ["nodemailer"],
};

export default nextConfig;
