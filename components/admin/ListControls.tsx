import Link from 'next/link';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

type Params = Record<string, string | undefined>;

/** Builds a query string from the current params with some values replaced; empty values are dropped. */
export function hrefWith(base: string, params: Params, changes: Params) {
  const next = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...params, ...changes })) if (v) next.set(k, v);
  const qs = next.toString();
  return qs ? `${base}?${qs}` : base;
}

/** Tabs that set one query parameter, with a count per tab. Plain links: no client JavaScript needed. */
export function FilterTabs({
  base,
  params,
  name,
  label,
  options,
}: {
  base: string;
  params: Params;
  name: string;
  label: string;
  options: { value: string; label: string; count?: number }[];
}) {
  const current = params[name] ?? '';
  return (
    <nav aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = current === o.value;
        return (
          <Link
            key={o.value || 'all'}
            href={hrefWith(base, params, { [name]: o.value, page: undefined })}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold transition-colors',
              active ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-teal-600 hover:text-teal-700'
            )}
          >
            {o.label}
            {o.count !== undefined && <span className={cn('font-normal', active ? 'text-teal-50' : 'text-slate-500')}>{o.count}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

/** GET search form that keeps the other filters as hidden fields. */
export function SearchBox({ params, placeholder, keep }: { params: Params; placeholder: string; keep: string[] }) {
  return (
    <form role="search" className="relative w-full sm:w-80">
      {keep.map((k) => (params[k] ? <input key={k} type="hidden" name={k} value={params[k]} /> : null))}
      <label htmlFor="admin-search" className="sr-only">Search</label>
      <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        id="admin-search"
        type="search"
        name="q"
        defaultValue={params.q ?? ''}
        placeholder={placeholder}
        className="field-input rounded-full py-2.5 pl-10 text-sm"
      />
    </form>
  );
}

export function Pagination({ base, params, page, pageCount, total }: { base: string; params: Params; page: number; pageCount: number; total: number }) {
  if (pageCount <= 1) return <p className="mt-4 text-sm text-slate-500">{total} {total === 1 ? 'result' : 'results'}</p>;
  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center justify-between gap-4 text-sm">
      <p className="text-slate-500">Page {page} of {pageCount} · {total} results</p>
      <div className="flex gap-2">
        {page > 1 ? (
          <Link href={hrefWith(base, params, { page: String(page - 1) })} className="btn btn-secondary btn-sm">Previous</Link>
        ) : null}
        {page < pageCount ? (
          <Link href={hrefWith(base, params, { page: String(page + 1) })} className="btn btn-secondary btn-sm">Next</Link>
        ) : null}
      </div>
    </nav>
  );
}

export const PAGE_SIZE = 25;

export function pageNumber(raw?: string) {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : 1;
}
