import { LOCALES, type Locale } from './config'

export type ServiceId =
  | 'software'
  | 'webapps'
  | 'rental'
  | 'network'
  | 'wifi'
  | 'cameras'
  | 'electrical'
  | 'automation'
  | 'about'

export type PageId = 'home' | 'quote' | 'legal' | ServiceId

export const PAGE_SLUGS: Record<Exclude<PageId, 'home'>, Record<Locale, string>> = {
  software: {
    hu: 'szoftverfejlesztes',
    en: 'software-development',
    de: 'softwareentwicklung',
  },
  webapps: {
    hu: 'webalkalmazasok',
    en: 'web-applications',
    de: 'webanwendungen',
  },
  rental: {
    hu: 'berelheto-weboldal',
    en: 'website-rental',
    de: 'website-mieten',
  },
  network: {
    hu: 'halozati-megoldasok',
    en: 'network-infrastructure',
    de: 'netzwerkinfrastruktur',
  },
  wifi: {
    hu: 'wifi-rendszerek',
    en: 'wifi-systems',
    de: 'wlan-systeme',
  },
  cameras: {
    hu: 'kamerarendszerek',
    en: 'camera-systems',
    de: 'kamerasysteme',
  },
  electrical: {
    hu: 'villanyszereles',
    en: 'electrical-engineering',
    de: 'elektrotechnik',
  },
  automation: {
    hu: 'automatizalas',
    en: 'automation',
    de: 'automatisierung',
  },
  about: {
    hu: 'rolunk',
    en: 'about',
    de: 'ueber-uns',
  },
  quote: {
    hu: 'ajanlatkeres',
    en: 'quote',
    de: 'anfrage',
  },
  legal: {
    hu: 'impresszum',
    en: 'imprint',
    de: 'impressum',
  },
}

export function localePath(locale: Locale, page: PageId, suffix = ''): string {
  const base = page === 'home' ? `/${locale}` : `/${locale}/${PAGE_SLUGS[page][locale]}`
  if (!suffix) return base
  if (suffix.startsWith('#') || suffix.startsWith('?')) return `${base}${suffix}`
  return `${base}/${suffix}`
}

export function resolvePageSlug(locale: Locale, slug: string): Exclude<PageId, 'home'> | null {
  for (const [pageId, slugs] of Object.entries(PAGE_SLUGS) as [
    Exclude<PageId, 'home'>,
    Record<Locale, string>,
  ][]) {
    if (slugs[locale] === slug) return pageId
  }
  return null
}

export function getAlternates(page: PageId): Record<Locale, string> {
  return {
    hu: localePath('hu', page),
    en: localePath('en', page),
    de: localePath('de', page),
  }
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length === 0) return `/${targetLocale}`
  const maybeLang = parts[0]
  if (!LOCALES.includes(maybeLang as Locale)) return `/${targetLocale}`
  const currentLocale = maybeLang as Locale
  if (parts.length === 1) return `/${targetLocale}`
  const pageId = resolvePageSlug(currentLocale, parts[1])
  if (!pageId) return `/${targetLocale}`
  return localePath(targetLocale, pageId)
}

export function allLocalizedSlugParams(): { lang: Locale; slug: string }[] {
  const params: { lang: Locale; slug: string }[] = []
  for (const lang of LOCALES) {
    for (const slugs of Object.values(PAGE_SLUGS)) {
      params.push({ lang, slug: slugs[lang] })
    }
  }
  return params
}
