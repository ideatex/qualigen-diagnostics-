'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, Clock, Search, X } from 'lucide-react';
import { SERVICES, SERVICE_CATEGORIES, type ServiceCategory } from '@/lib/data';
import { cn } from '@/lib/utils';

type Filter = 'All' | ServiceCategory;

export function ServicesExplorer() {
  const [filter, setFilter] = useState<Filter>('All');
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      if (filter !== 'All' && s.category !== filter) return false;
      if (!q) return true;
      return [s.title, s.shortDesc, ...s.features].some((t) => t.toLowerCase().includes(q));
    });
  }, [filter, query]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: SERVICES.length };
    for (const s of SERVICES) c[s.category] = (c[s.category] ?? 0) + 1;
    return c;
  }, []);

  return (
    <div>
      {/* Controls */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {(['All', ...SERVICE_CATEGORIES] as Filter[]).map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={active}
                className={cn(
                  'min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                  active
                    ? 'border-teal-600 bg-teal-600 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-teal-600 hover:text-teal-700'
                )}
              >
                {cat} <span className={cn('ml-1 font-normal', active ? 'text-teal-50' : 'text-slate-500')}>{counts[cat]}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <label htmlFor="service-search" className="sr-only">Search tests and services</label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tests, e.g. thyroid"
            className="field-input rounded-full pl-12 pr-11"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {results.length} {results.length === 1 ? 'service' : 'services'} shown
      </p>

      {results.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="mb-2 text-lg font-semibold text-slate-900">No services match “{query}”.</p>
          <p className="mb-6 text-slate-600">Try another term, or call us. We offer many more tests than are listed here.</p>
          <button type="button" onClick={() => { setQuery(''); setFilter('All'); }} className="btn btn-secondary">
            Show all services
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {results.map((service) => {
            const Icon = service.icon;
            return (
              <li key={service.slug} className="card group flex flex-col overflow-hidden transition-[border-color,box-shadow] hover:border-teal-300 hover:shadow-md">
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy-700">
                    {service.category}
                  </span>
                </div>
                <div className="flex flex-grow flex-col p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="font-heading text-xl font-bold text-slate-900">{service.title}</h3>
                  </div>
                  <p className="mb-4 text-[15px] leading-relaxed text-slate-600">{service.shortDesc}</p>
                  <ul className="mb-5 space-y-2 text-sm text-slate-700">
                    {service.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="mb-5 mt-auto flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">
                    <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                    <span><span className="font-semibold">Reports:</span> {service.tat}</span>
                  </p>
                  <div className="flex gap-3">
                    <Link href={`/services/${service.slug}`} className="btn btn-secondary btn-sm flex-1">
                      Details<span className="sr-only"> about {service.title}</span>
                    </Link>
                    <Link href={`/book-appointment?service=${service.slug}`} className="btn btn-primary btn-sm flex-1">
                      Book<span className="sr-only"> {service.title}</span> <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
