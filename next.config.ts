import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimize images for Cloudflare
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080], // Reduced sizes
    imageSizes: [32, 64, 96, 128], // Reduced sizes
  },

  // Enable static export for Cloudflare Pages
  output: 'export',

  // Optimize for production
  compress: true,

  // Remove trailing slash for consistency
  trailingSlash: false,

  // Reduce file count for Cloudflare
  generateBuildId: () => 'build',

  // Environment variables
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://your-site.pages.dev',
  },
};

export default nextConfig;
