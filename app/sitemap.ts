import { MetadataRoute } from 'next'
import { allCaseStudies } from './work/caseStudies'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mherron.com'
  const now = new Date()

  const pages = [
    { url: baseUrl, priority: 1 },
    { url: `${baseUrl}/fractional-cmo`, priority: 0.9 },
    { url: `${baseUrl}/ai-marketing-systems`, priority: 0.9 },
    { url: `${baseUrl}/fintech-marketing`, priority: 0.9 },
    { url: `${baseUrl}/work`, priority: 0.9 },
    { url: `${baseUrl}/experience`, priority: 0.7 },
  ].map((p) => ({ ...p, lastModified: now, changeFrequency: 'monthly' as const }))

  const caseStudies = allCaseStudies.map((c) => ({
    url: `${baseUrl}/work/${c.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [...pages, ...caseStudies]
}
