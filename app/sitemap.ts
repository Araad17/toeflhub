import type { MetadataRoute } from 'next'
import { extraLinks, navLinks, news, programs } from '@/lib/data'

const BASE = 'https://toeflhub.ir'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    ...[...navLinks, ...extraLinks].map((l) => ({
      url: `${BASE}${l.href === '/' ? '' : l.href}`,
      lastModified: now,
      priority: l.href === '/' ? 1 : 0.8,
    })),
    ...programs.map((p) => ({ url: `${BASE}/programs/${p.slug}`, lastModified: now, priority: 0.7 })),
    ...news.map((n) => ({ url: `${BASE}/news/${n.id}`, lastModified: now, priority: 0.6 })),
  ]
}
