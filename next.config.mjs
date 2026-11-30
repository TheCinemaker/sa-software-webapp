/** @type {import('next').NextConfig} */
const nextConfig = {
  // A canonical, sitemap és megosztási kép címe: Netlify-on az URL változó a webhely elsődleges címe
  // (saját domain beállítása után automatikusan az lesz).
  env: {
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
