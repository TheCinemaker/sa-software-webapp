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

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter' })
const heading = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-archivo' })
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono-jb' })

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  ...pageMetadata({
    title: 'SA Software and Network Solutions | Software Engineering & IT Infrastructure',
    description: 'Egyedi szoftverfejlesztés, vállalati hálózati infrastruktúra és rendszerintegráció. Tervezés, kivitelezés és támogatás Magyarországon és Ausztriában.',
    path: '/',
    keywords: ['SA Software and Network Solutions', 'egyedi szoftverfejlesztés', 'webalkalmazás fejlesztés', 'IT infrastruktúra', 'hálózatépítés', 'vállalati Wi-Fi', 'optikai hálózat', 'rendszerintegráció', 'üzleti automatizálás'],
  }),
  verification: company.googleSiteVerification ? { google: company.googleSiteVerification } : undefined,
}

export const viewport: Viewport = { colorScheme: 'dark light', themeColor: '#101821', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu" className={`${inter.variable} ${heading.variable} ${mono.variable}`}>
      <body><JsonLd data={businessJsonLd()} /><PublicOnly><SiteHeader /></PublicOnly>{children}<PublicOnly><SiteFooter /><BackToTop /><Consent /></PublicOnly></body>
    </html>
  )
}
