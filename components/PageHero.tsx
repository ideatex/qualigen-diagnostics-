import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  description?: string;
  eyebrow?: string;
  breadcrumbs?: Crumb[];
  children?: React.ReactNode;
  className?: string;
  align?: 'left' | 'center';
}

/**
 * Shared inner-page header: a navy brand band with the page title,
 * an optional breadcrumb trail (also emitted as BreadcrumbList JSON-LD)
 * and optional actions/content.
 */
export function PageHero({ title, description, eyebrow, breadcrumbs, children, className, align = 'left' }: PageHeroProps) {
  const centered = align === 'center';
  return (
    <section
      className={cn(
        'relative overflow-hidden bg-navy-900 text-white pt-32 pb-14 md:pt-36 md:pb-16',
        className
      )}
    >
      {/* Brand rings from the logo, drawn large and quiet in the corner */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-10 h-[420px] w-[420px] opacity-[0.12] md:right-0"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="70" cy="120" r="38" stroke="#a78bfa" strokeWidth="10" />
        <circle cx="110" cy="100" r="44" stroke="#facc15" strokeWidth="10" />
        <circle cx="150" cy="80" r="50" stroke="#2dd4bf" strokeWidth="10" />
      </svg>

      <div className={cn('container-custom relative', centered && 'text-center')}>
        {breadcrumbs && breadcrumbs.length > 0 && <JsonLd data={breadcrumbSchema(breadcrumbs)} />}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className={cn('flex flex-wrap items-center gap-1.5 text-sm text-navy-100', centered && 'justify-center')}>
              {breadcrumbs.map((crumb, i) => {
                const last = i === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="flex items-center gap-1.5">
                    {crumb.href && !last ? (
                      <Link href={crumb.href} className="hover:text-white hover:underline underline-offset-4">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span aria-current={last ? 'page' : undefined} className={last ? 'text-white font-medium' : undefined}>
                        {crumb.label}
                      </span>
                    )}
                    {!last && <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-navy-200" />}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {eyebrow && <p className="mb-3 text-sm font-semibold text-teal-300">{eyebrow}</p>}

        <h1 className="font-heading text-3xl font-bold leading-tight tracking-tight md:text-5xl">{title}</h1>

        {description && (
          <p className={cn('mt-4 max-w-2xl text-lg leading-relaxed text-navy-100', centered && 'mx-auto')}>
            {description}
          </p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
