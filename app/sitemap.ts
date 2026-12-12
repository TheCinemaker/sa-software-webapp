import type { MetadataRoute } from 'next'
import { company } from '@/lib/company'
import { LOCALES } from '@/lib/i18n/config'
import { localePath, PAGE_SLUGS, type PageId } from '@/lib/i18n/routes'

export default function sitemap(): MetadataRoute.Sitemap {
  const pageIds: PageId[] = [
    'home',
    ...(Object.keys(PAGE_SLUGS) as Exclude<PageId, 'home'>[]),
  ]

  const entries: MetadataRoute.Sitemap = []

  for (const pageId of pageIds) {
    const languages = Object.fromEntries(
      LOCALES.map((locale) => [locale, `${company.url}${localePath(locale, pageId)}`]),
    )

    for (const locale of LOCALES) {
      entries.push({
        url: `${company.url}${localePath(locale, pageId)}`,
        changeFrequency: pageId === 'quote' || pageId === 'legal' ? 'yearly' : 'monthly',
        priority: pageId === 'home' ? 1 : pageId === 'legal' ? 0.2 : 0.8,
        alternates: { languages },
      })
    }
  }

  return entries
}
