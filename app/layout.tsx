import type { Metadata, Viewport } from 'next'
import { Archivo, Inter, JetBrains_Mono } from 'next/font/google'
import { company } from '@/lib/company'
import { getAlternates } from '@/lib/i18n/routes'
import { pageMetadata } from '@/lib/seo'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter' })
const heading = Archivo({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-archivo' })
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono-jb' })

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  ...pageMetadata({
    title: 'SA Software and Network Solutions | Software Engineering & IT Infrastructure',
    description:
      'Egyedi szoftverfejlesztés, vállalati hálózati infrastruktúra és rendszerintegráció. Tervezés, kivitelezés és támogatás Magyarországon és Ausztriában.',
    path: '/hu',
    keywords: [
      'SA Software and Network Solutions',
      'egyedi szoftverfejlesztés',
      'webalkalmazás fejlesztés',
      'IT infrastruktúra',
      'hálózatépítés',
      'vállalati Wi-Fi',
      'rendszerintegráció',
      'üzleti automatizálás',
    ],
    locale: 'hu',
    alternates: getAlternates('home'),
  }),
  verification: company.googleSiteVerification
    ? { google: company.googleSiteVerification }
    : undefined,
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0d0d0c',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu" className={`${inter.variable} ${heading.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
