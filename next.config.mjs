import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  // A canonical, sitemap és megosztási kép címe: Netlify-on az URL változó a webhely elsődleges címe
  // (saját domain beállítása után automatikusan az lesz).
  env: {
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'http://localhost:3000'),
  },
  turbopack: {
    root: rootDir,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    const legacyHungarianSlugs = [
      'szoftverfejlesztes',
      'webalkalmazasok',
      'berelheto-weboldal',
      'halozati-megoldasok',
      'wifi-rendszerek',
      'kamerarendszerek',
      'villanyszereles',
      'automatizalas',
      'rolunk',
      'ajanlatkeres',
      'impresszum',
    ]
    return legacyHungarianSlugs.map((slug) => ({
      source: `/${slug}`,
      destination: `/hu/${slug}`,
      permanent: true,
    }))
  },
}

export default nextConfig
