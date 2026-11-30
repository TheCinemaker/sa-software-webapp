import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Manrope, Sora } from 'next/font/google'
import { BackToTop } from '@/components/back-to-top'
import { Consent } from '@/components/consent'
import { PublicOnly } from '@/components/public-only'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { company } from '@/lib/company'
import { businessJsonLd, JsonLd, pageMetadata } from '@/lib/seo'
import './globals.css'

// latin-ext kell az ő és ű betűkhöz
const sora = Sora({ subsets: ['latin', 'latin-ext'], variable: '--font-sora' })
const manrope = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-manrope' })
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono-jb' })

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  ...pageMetadata({
    title: 'SA Software and Network Solutions | Szoftverfejlesztés és IT',
    description: 'Egyedi szoftverfejlesztés, webalkalmazások, hálózati infrastruktúra, Wi-Fi és kamerarendszerek. Professzionális IT-megoldások Magyarországon és Ausztriában.',
    path: '/',
    keywords: [
      'szoftverfejlesztés és IT megoldások', 'egyedi szoftverfejlesztés', 'webalkalmazás fejlesztés', 'IT infrastruktúra tervezés',
      'hálózatépítés', 'vállalati Wi-Fi rendszerek', 'hálózati rendszerek telepítése', 'üzleti folyamatok automatizálása',
      'egyedi üzleti alkalmazások', 'szoftverfejlesztés Kőszeg', 'IT szolgáltatások Szombathely', 'hálózatépítés Vas vármegye',
    ],
  }),
  verification: company.googleSiteVerification ? { google: company.googleSiteVerification } : undefined,
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050409',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu" className={`${sora.variable} ${manrope.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={businessJsonLd()} />
        <PublicOnly><SiteHeader /></PublicOnly>
        {children}
        <PublicOnly>
          <SiteFooter />
          <BackToTop />
          <Consent />
        </PublicOnly>
      </body>
    </html>
  )
}
