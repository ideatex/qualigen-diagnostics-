import type { MetadataRoute } from 'next';
import { SERVICES, BLOG_POSTS } from '@/lib/data';
import { prisma } from '@/lib/prisma';
import { absoluteUrl } from '@/lib/seo';

/**
 * Date the static page content last changed meaningfully. Update it when
 * page copy changes so `lastModified` stays truthful (search engines
 * discount sitemaps that report "now" for every URL).
 */
const CONTENT_UPDATED = '2026-12-02';

// Regenerate hourly so posts published from the admin appear without a rebuild.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/book-appointment', priority: 0.8, changeFrequency: 'yearly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'yearly' },
    { path: '/about', priority: 0.7, changeFrequency: 'yearly' },
    { path: '/download-reports', priority: 0.6, changeFrequency: 'yearly' },
    { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/privacy-policy', priority: 0.2, changeFrequency: 'yearly' },
    { path: '/terms', priority: 0.2, changeFrequency: 'yearly' },
  ];

  const staticRoutes = pages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: CONTENT_UPDATED,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
    images: [absoluteUrl(service.image)],
  }));

  // Posts created in the admin take precedence over built-in posts with the same slug.
  let dbPosts: { slug: string; updatedAt: Date; coverImage: string }[] = [];
  try {
    dbPosts = await prisma.blogPost.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true, coverImage: true },
    });
  } catch (error) {
    console.error('Listing blog posts for the sitemap failed:', error);
  }
  const dbSlugs = new Set(dbPosts.map((p) => p.slug));

  const blogRoutes = [
    ...dbPosts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      images: post.coverImage ? [absoluteUrl(post.coverImage)] : undefined,
    })),
    ...BLOG_POSTS.filter((p) => !dbSlugs.has(p.slug)).map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: CONTENT_UPDATED > post.datePublished ? CONTENT_UPDATED : post.datePublished,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
      images: [absoluteUrl(post.image)],
    })),
  ];

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
