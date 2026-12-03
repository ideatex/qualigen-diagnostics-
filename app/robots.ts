import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/seo';

/**
 * All crawlers, including AI search crawlers (OAI-SearchBot, PerplexityBot,
 * Claude-SearchBot, Google-Extended and others), may read the public site.
 * Only the admin area and API routes are excluded.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api/'],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
