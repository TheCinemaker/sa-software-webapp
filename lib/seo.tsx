import type { Metadata } from 'next'
import { company } from './company'
import { DEFAULT_LOCALE, LOCALE_META, type Locale } from './i18n/config'

const ogImage = {
  url: '/visuals/hero-architecture.jpg',
  width: 1920,
  height: 1080,
  alt: company.brand,
}

export function pageMetadata({
  title,
  description,
  path,
  keywords,
  locale = DEFAULT_LOCALE,
  alternates,
}: {
  title: string
  description: string
  path: string
  keywords: string[]
  locale?: Locale
  alternates?: Record<Locale, string>
}): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: path,
      ...(alternates
        ? {
            languages: {
              ...alternates,
              'x-default': alternates.hu,
            },
          }
        : {}),
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: company.brand,
      locale: LOCALE_META[locale].ogLocale,
      type: 'website',
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  }
}

const businessId = `${company.url}/#business`

const address = {
  '@type': 'PostalAddress',
  streetAddress: company.street,
  postalCode: company.zip,
  addressLocality: company.city,
  addressCountry: 'HU',
}

const knowsAboutByLocale: Record<Locale, string[]> = {
  hu: [
    'Egyedi szoftverfejlesztés',
    'Webalkalmazás fejlesztés',
    'Hálózatépítés',
    'Wi-Fi rendszerek',
    'IP kamerarendszerek',
    'Villanyszerelés és egyedi LED világítás',
    'Üzleti automatizálás',
  ],
  en: [
    'Bespoke Software Development',
    'Web Application Engineering',
    'Enterprise Network Infrastructure',
    'Commercial Wi-Fi Systems',
    'IP Surveillance Systems',
    'Electrical Engineering & Custom LED Lighting',
    'Business Process Automation',
  ],
  de: [
    'Individuelle Softwareentwicklung',
    'Webanwendungen',
    'Netzwerkinfrastruktur',
    'Enterprise WLAN-Systeme',
    'IP-Videosysteme',
    'Elektrotechnik & individuelle LED-Beleuchtung',
    'Prozessautomatisierung',
  ],
}

const homeLabelByLocale: Record<Locale, string> = {
  hu: 'Főoldal',
  en: 'Home',
  de: 'Startseite',
}

export const businessJsonLd = (locale: Locale = DEFAULT_LOCALE) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': businessId,
  name: company.name,
  alternateName: company.brand,
  url: `${company.url}/${locale}`,
  image: `${company.url}/visuals/hero-architecture.jpg`,
  email: company.email,
  taxID: company.taxNumber,
  address,
  areaServed: company.areaServed,
  knowsAbout: knowsAboutByLocale[locale],
})

export const serviceJsonLd = (
  name: string,
  description: string,
  path: string,
  _locale: Locale = DEFAULT_LOCALE,
) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${company.url}${path}`,
  provider: { '@id': businessId },
  areaServed: company.areaServed,
})

export const breadcrumbJsonLd = (
  name: string,
  path: string,
  locale: Locale = DEFAULT_LOCALE,
) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: homeLabelByLocale[locale],
      item: `${company.url}/${locale}`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name,
      item: `${company.url}${path}`,
    },
  ],
})

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
