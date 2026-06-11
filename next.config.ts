import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [new URL("https://melbjs.com/avatars/**.jpg")],
  },
  output: "standalone",
};

export default nextConfig;
