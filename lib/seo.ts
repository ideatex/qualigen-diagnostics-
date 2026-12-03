import type { Metadata } from 'next';
import { SITE_CONFIG } from './data';

export const DEFAULT_OG_IMAGE = '/images/og-qualigen-diagnostics.jpg';

/** Absolute URL on the production domain, for structured data and feeds. */
export function absoluteUrl(path = '/'): string {
  return new URL(path, SITE_CONFIG.url).toString();
}

interface PageMetaInput {
  /** Full <title>, used as-is (no template suffix). Aim for 50–65 characters. */
  title: string;
  /** Unique meta description. Aim for 120–160 characters. */
  description: string;
  /** Path of the page, e.g. "/services". Becomes the canonical URL. */
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}

/**
 * Builds consistent page metadata: title, description, canonical URL,
 * Open Graph and Twitter tags. Page-level openGraph replaces the root one
 * entirely in Next.js, so every field is set here rather than inherited.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = 'website',
  publishedTime,
  modifiedTime,
  noindex,
}: PageMetaInput): Metadata {
  const images = [{ url: image, alt: imageAlt ?? title }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: SITE_CONFIG.name,
      locale: 'en_IN',
      title,
      description,
      images,
      ...(type === 'article' ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.map((i) => i.url),
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

/** "Page | Qualigen Diagnostics", shortened to "Page | Qualigen" when that keeps the title under ~65 characters. */
export function withBrand(title: string): string {
  const full = `${title} | ${SITE_CONFIG.name}`;
  return full.length <= 65 ? full : `${title} | Qualigen`;
}

/** Converts a human date such as "October 15, 2025" to YYYY-MM-DD. */
export function isoDate(input: string | Date): string {
  // Parse date-only strings as UTC so the day doesn't shift with the server's time zone.
  const d = typeof input === 'string' ? new Date(/^\d{4}-\d{2}-\d{2}$/.test(input) ? input : `${input} UTC`) : input;
  return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
}
