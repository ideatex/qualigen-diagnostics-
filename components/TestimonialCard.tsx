import { Star, Quote } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  rating: number;
}

export function TestimonialCard({ name, role, content, rating }: TestimonialCardProps) {
  return (
    <figure className="card relative flex h-full flex-col p-6 md:p-7">
      <Quote aria-hidden="true" className="absolute right-6 top-6 h-8 w-8 fill-current text-teal-50" />
      <div className="mb-4 flex gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            aria-hidden="true"
            className={`h-4 w-4 ${i < rating ? 'fill-current text-amber-400' : 'text-slate-200'}`}
          />
        ))}
      </div>
      <blockquote className="relative mb-6 flex-grow leading-relaxed text-slate-700">
        <p>&ldquo;{content}&rdquo;</p>
      </blockquote>
      <figcaption className="flex items-center gap-3">
        <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-50 text-lg font-bold text-navy-700">
          {name.charAt(0)}
        </span>
        <span>
          <span className="block font-heading font-semibold text-slate-900">{name}</span>
          <span className="block text-sm text-slate-500">{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
