import { DEFAULT_LOCALE, type Locale } from './i18n/config'
import { PAGE_SLUGS, resolvePageSlug, type ServiceId } from './i18n/routes'
import { SERVICES_COPY, type LocalizedService, type Proof } from './i18n/services'

export type { Proof }

export type Service = LocalizedService & {
  slug: string
}

export function getServices(locale: Locale = DEFAULT_LOCALE): Service[] {
  return SERVICES_COPY[locale].map((service) => ({
    ...service,
    slug: PAGE_SLUGS[service.id][locale],
  }))
}

export function getServiceById(locale: Locale, id: ServiceId): Service | undefined {
  return getServices(locale).find((service) => service.id === id)
}

export function getServiceBySlug(locale: Locale, slug: string): Service | undefined {
  const pageId = resolvePageSlug(locale, slug)
  if (!pageId || pageId === 'quote' || pageId === 'legal') return undefined
  return getServiceById(locale, pageId)
}

export const services: Service[] = getServices(DEFAULT_LOCALE)
export const getService = (slug: string) => getServiceBySlug(DEFAULT_LOCALE, slug)
