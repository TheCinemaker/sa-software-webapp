import type { Metadata } from 'next'
import { company } from './company'

const ogImage = { url: '/og.jpg', width: 1200, height: 630, alt: company.brand }

export function pageMetadata({ title, description, path, keywords }: { title: string; description: string; path: string; keywords: string[] }): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: company.brand, locale: 'hu_HU', type: 'website', images: [ogImage] },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage.url] },
  }
}

const businessId = `${company.url}/#business`
const personId = `${company.url}/rolunk#avar-szilveszter`

const address = {
  '@type': 'PostalAddress',
  streetAddress: company.street,
  postalCode: company.zip,
  addressLocality: company.city,
  addressCountry: 'HU',
}

export const businessJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': businessId,
  name: company.brand,
  url: company.url,
  image: `${company.url}/og.jpg`,
  email: company.email,
  telephone: company.phoneHref.replace('tel:', ''),
  taxID: company.taxNumber,
  address,
  areaServed: company.areaServed,
  founder: { '@type': 'Person', '@id': personId, name: company.owner },
  knowsAbout: ['Egyedi szoftverfejlesztés', 'Webalkalmazás fejlesztés', 'Hálózatépítés', 'Wi-Fi rendszerek', 'IP kamerarendszerek', 'Üzleti automatizálás'],
})

export const personJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': personId,
  name: company.owner,
  url: `${company.url}/rolunk`,
  jobTitle: 'Szoftverfejlesztő és hálózati szakember',
  worksFor: { '@id': businessId },
  telephone: company.phoneHref.replace('tel:', ''),
  email: company.email,
})

export const serviceJsonLd = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: `${company.url}${path}`,
  provider: { '@id': businessId },
  areaServed: company.areaServed,
})

export const breadcrumbJsonLd = (name: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Főoldal', item: company.url },
    { '@type': 'ListItem', position: 2, name, item: `${company.url}${path}` },
  ],
})

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
