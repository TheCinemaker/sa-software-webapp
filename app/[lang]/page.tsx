import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HomePage } from '@/components/home-page'
import { isLocale } from '@/lib/i18n/config'
import { HOME_COPY } from '@/lib/i18n/home'
import { getAlternates, localePath } from '@/lib/i18n/routes'
import { pageMetadata } from '@/lib/seo'

type Props = {
  params: Promise<{ lang: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const copy = HOME_COPY[lang]
  return pageMetadata({
    title: copy.meta.title,
    description: copy.meta.description,
    path: localePath(lang, 'home'),
    keywords: copy.meta.keywords,
    locale: lang,
    alternates: getAlternates('home'),
  })
}

export default async function LocalizedHomePage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return <HomePage lang={lang} />
}
