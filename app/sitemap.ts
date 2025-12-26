import { MetadataRoute } from 'next'
import { getProjectSlugs } from '../lib/content'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://example.com'
  const pages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
    { url: `${base}/contact`, lastModified: new Date() },
    { url: `${base}/resources`, lastModified: new Date() }
  ]
  const works = getProjectSlugs().map((slug) => ({
    url: `${base}/works/${slug}`,
    lastModified: new Date()
  }))
  return [...pages, ...works]
}
