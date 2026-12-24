import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  // GitHub Pages repository URL
  basePath: "/MyPortfolio",

  // Generate folders with index.html files
  trailingSlash: true,

  // Images are fetched directly from Google Drive
  images: {
    unoptimized: true,
  },
};

export default nextConfig;