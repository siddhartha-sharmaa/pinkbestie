import type { MetadataRoute } from 'next'
import { getSiteUrl } from '@/lib/quiz-codec'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl()
  const lastModified = new Date()
  return [
    { url: `${base}/`, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/crush-quiz`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/couple-quiz`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/best-friend-questions`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${base}/best-friend-quiz-whatsapp`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/hindi-friendship-quiz`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/truth-or-dare-questions`, lastModified, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${base}/about`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/privacy-policy`, lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${base}/disclaimer`, lastModified, changeFrequency: 'yearly', priority: 0.4 },
  ]
}
