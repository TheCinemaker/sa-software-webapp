import { notFound } from 'next/navigation'
import { BackToTop } from '@/components/back-to-top'
import { Consent } from '@/components/consent'
import { HtmlLang } from '@/components/html-lang'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { isLocale, LOCALES } from '@/lib/i18n/config'
import { businessJsonLd, JsonLd } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }))
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ lang: string }>
}>) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()

  return (
    <>
      <HtmlLang lang={lang} />
      <JsonLd data={businessJsonLd(lang)} />
      <SiteHeader lang={lang} />
      {children}
      <SiteFooter lang={lang} />
      <BackToTop lang={lang} />
      <Consent lang={lang} />
    </>
  )
}
