import type { MetadataRoute } from 'next'

/** L'app et les routes d'API n'ont rien à indexer : seule la landing compte. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/app', '/api/'] },
    sitemap: 'https://obskura.netlify.app/sitemap.xml',
  }
}
