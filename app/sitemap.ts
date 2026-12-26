export const dynamic = 'force-static'
import type { MetadataRoute } from 'next'
import { company } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: company.url, changeFrequency: 'monthly', priority: 1 }]
}
