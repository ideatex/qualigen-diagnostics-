import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  description?: string;
  centered?: boolean;
  className?: string;
  as?: 'h2' | 'h3';
}

export function SectionHeading({ title, subtitle, description, centered = true, className, as: Tag = 'h2' }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 md:mb-12", centered && "text-center", className)}>
      {subtitle && (
        <p className="mb-2 text-sm font-semibold text-teal-700">
          {subtitle}
        </p>
      )}
      <Tag className="font-heading text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl">
        {title}
      </Tag>
      {description && (
        <p className={cn("mt-4 max-w-2xl text-lg leading-relaxed text-slate-600", centered && "mx-auto")}>
          {description}
        </p>
      )}
    </div>
  );
}
