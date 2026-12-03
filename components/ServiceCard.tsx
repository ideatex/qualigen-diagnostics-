import Link from 'next/link';
import { ArrowRight, LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  slug: string;
  className?: string;
}

export function ServiceCard({ title, description, icon: Icon, slug, className }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${slug}`}
      className={cn(
        "card group flex h-full flex-col p-6 transition-[border-color,box-shadow] duration-200 hover:border-teal-300 hover:shadow-md",
        className
      )}
    >
      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700 transition-colors duration-200 group-hover:bg-teal-600 group-hover:text-white">
        <Icon aria-hidden="true" className="h-6 w-6" />
      </span>
      <h3 className="mb-2 font-heading text-xl font-semibold text-slate-900 transition-colors group-hover:text-teal-700">
        {title}
      </h3>
      <p className="mb-5 flex-grow text-[15px] leading-relaxed text-slate-600">
        {description}
      </p>
      <span className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700">
        Learn more<span className="sr-only"> about {title}</span>
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
