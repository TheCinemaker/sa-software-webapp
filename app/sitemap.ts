import type { MetadataRoute } from 'next'
import { company } from '@/lib/company'
import { services } from '@/lib/services'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: company.url, changeFrequency: 'monthly', priority: 1 },
    ...services.map((s) => ({ url: `${company.url}/${s.slug}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${company.url}/ajanlatkeres`, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${company.url}/impresszum`, changeFrequency: 'yearly', priority: 0.2 },
  ]
}
