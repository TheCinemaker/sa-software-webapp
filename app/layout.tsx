import type { Metadata, Viewport } from 'next'
import { Archivo, Inter, JetBrains_Mono } from 'next/font/google'
import { BackToTop } from '@/components/back-to-top'
import { Consent } from '@/components/consent'
import { PublicOnly } from '@/components/public-only'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { company } from '@/lib/company'
import { businessJsonLd, JsonLd, pageMetadata } from '@/lib/seo'
import './globals.css'

// latin-ext kell az ő és ű betűkhöz
const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter' })
const heading = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-archivo' })
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono-jb' })

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  ...pageMetadata({
    title: 'SA Software | Szoftverfejlesztés és IT',
    description: 'Egyedi szoftverfejlesztés, webalkalmazások, hálózati infrastruktúra, Wi-Fi és kamerarendszerek. Professzionális IT-megoldások Magyarországon és Ausztriában.',
    path: '/',
    keywords: [
      'szoftverfejlesztés és IT megoldások', 'egyedi szoftverfejlesztés', 'webalkalmazás fejlesztés', 'IT infrastruktúra tervezés',
      'hálózatépítés', 'vállalati Wi-Fi rendszerek', 'hálózati rendszerek telepítése', 'üzleti folyamatok automatizálása',
      'egyedi üzleti alkalmazások', 'IT szolgáltatások Szombathely', 'hálózatépítés Vas vármegye',
    ],
  }),
  verification: company.googleSiteVerification ? { google: company.googleSiteVerification } : undefined,
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu" className={`${inter.variable} ${heading.variable} ${mono.variable}`}>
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
