import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [new URL("https://melbjs.com/avatars/**.jpg")],
  },
  output: "standalone",
  deploymentId: process.env.GIT_SHA,
  assetPrefix: process.env.ASSET_PREFIX,
};

export default nextConfig;
