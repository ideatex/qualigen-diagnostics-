import { AREAS_SERVED, BLOG_POSTS, FAQ_ITEMS, LEAD_DOCTOR, SERVICES, SITE_CONFIG } from '@/lib/data';
import { absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

/**
 * /llms.txt: a plain-text summary of the clinic for AI assistants and
 * answer engines (see llmstxt.org). Generated from the same data as the
 * pages, so the facts never drift from the site.
 */
export function GET() {
  const lines = [
    `# ${SITE_CONFIG.name}`,
    '',
    `> ${SITE_CONFIG.description}`,
    '',
    `- Address: ${SITE_CONFIG.address}`,
    `- Phone: ${SITE_CONFIG.phone}${SITE_CONFIG.phone2 ? `, ${SITE_CONFIG.phone2}` : ''} (WhatsApp: ${SITE_CONFIG.whatsapp})`,
    `- Email: ${SITE_CONFIG.email}`,
    `- Hours: ${SITE_CONFIG.workingHours}`,
    `- Lead physician: ${LEAD_DOCTOR.name}, ${LEAD_DOCTOR.credentials}`,
    `- Operated by: ${SITE_CONFIG.parentCompany}`,
    `- Home sample collection: within about 10 km, including ${AREAS_SERVED.join(', ')}`,
    `- Map: ${SITE_CONFIG.mapsUrl}`,
    '',
    '## Services',
    '',
    ...SERVICES.map(
      (s) => `- [${s.title}](${absoluteUrl(`/services/${s.slug}`)}): ${s.summary} Also called: ${s.alternateNames.join(', ')}. Typical duration: ${s.duration}. Report: ${s.tat}.`
    ),
    '',
    '## Frequently asked questions',
    '',
    ...FAQ_ITEMS.map((f) => `- **${f.question}** ${f.answer}`),
    '',
    '## Patient guides',
    '',
    ...BLOG_POSTS.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.excerpt}`),
    '',
    '## Key pages',
    '',
    `- [Book an appointment](${absoluteUrl('/book-appointment')})`,
    `- [Get your reports](${absoluteUrl('/download-reports')})`,
    `- [Contact and directions](${absoluteUrl('/contact')})`,
    `- [About the clinic](${absoluteUrl('/about')})`,
    '',
    'Information on this site is general and not a substitute for advice from your own doctor. In a medical emergency in India, call 108.',
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
