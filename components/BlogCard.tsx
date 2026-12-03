import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar } from 'lucide-react';

export interface BlogCardPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

export function BlogCard({ post, headingLevel = 'h3' }: { post: BlogCardPost; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-[border-color,box-shadow] duration-200 hover:border-teal-300 hover:shadow-md">
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        <Image
          src={post.image}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-grow flex-col p-6">
        <p className="mb-3 flex items-center gap-2 text-sm text-slate-500">
          <Calendar aria-hidden="true" className="h-4 w-4" />
          <time>{post.date}</time>
        </p>
        <Heading className="mb-3 font-heading text-xl font-bold leading-snug text-slate-900 line-clamp-2">
          {/* Stretched link makes the whole card clickable with a single tab stop */}
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-teal-700">
            {post.title}
          </Link>
        </Heading>
        <p className="mb-5 flex-grow text-[15px] leading-relaxed text-slate-600 line-clamp-3">{post.excerpt}</p>
        <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
          Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
