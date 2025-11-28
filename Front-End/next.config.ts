import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Aceita qualquer domínio externo
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // qualquer domínio
      },
      {
        protocol: "http",
        hostname: "**", // qualquer domínio
      },
    ],
  },
};

export default nextConfig;
