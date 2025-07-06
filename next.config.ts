/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Enables static export
  basePath: '/MyPortfolio', // Matches your repository name for GitHub Pages
  assetPrefix: '/MyPortfolio/', // Ensures assets are correctly pathed
};

export default nextConfig;