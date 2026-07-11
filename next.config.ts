import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/portofolio",
  images: {
    loader: "custom",
    loaderFile: "./lib/loader.ts",
  },
};

export default nextConfig;
