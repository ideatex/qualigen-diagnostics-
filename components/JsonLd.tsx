import { siteGraph } from '@/lib/schema';

/**
 * Renders schema.org JSON-LD. `<` is escaped so content can never close the
 * script tag early. With no `data`, renders the site-wide clinic + website graph.
 */
export function JsonLd({ data }: { data?: Record<string, unknown> }) {
  const json = JSON.stringify(data ?? siteGraph()).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
