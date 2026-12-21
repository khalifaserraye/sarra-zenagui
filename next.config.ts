import type { NextConfig } from 'next';

/**
 * Export statique (dossier `out/`) : hébergeable partout (Vercel, Netlify, GitHub Pages, OVH…).
 * Pour GitHub Pages dans un sous-dossier : NEXT_PUBLIC_BASE_PATH=/nom-du-depot npm run build
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
