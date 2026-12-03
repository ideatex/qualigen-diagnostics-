import { prisma } from '@/lib/prisma';
import { BLOG_POSTS, SERVICES, SITE_CONFIG } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { PageHero } from '@/components/PageHero';
import { Calendar, Building2, ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { cache } from 'react';
import { formatClinicDate } from '@/lib/validation';
import { telHref } from '@/lib/utils';
import { ArticleBody } from '@/components/ArticleBody';
import { JsonLd } from '@/components/JsonLd';
import { isoDate, pageMetadata, withBrand } from '@/lib/seo';
import { articleSchema } from '@/lib/schema';

const FALLBACK_COVER = '/images/diagnostic-technology.jpg';

interface Post {
  title: string;
  excerpt: string;
  metaDescription: string;
  content: string;
  coverImage: string;
  date: string;
  /** YYYY-MM-DD, for structured data and <time dateTime>. */
  datePublished: string;
  dateModified?: string;
  relatedServices: string[];
}

/** Looks up a post in the database first, then the built-in articles. Cached per request. */
const getPost = cache(async (slug: string): Promise<Post | null> => {
  try {
    const dbPost = await prisma.blogPost.findUnique({ where: { slug } });
    if (dbPost && dbPost.published) {
      return {
        title: dbPost.title,
        excerpt: dbPost.excerpt,
        metaDescription: dbPost.excerpt,
        content: dbPost.content,
        coverImage: dbPost.coverImage || FALLBACK_COVER,
        date: formatClinicDate(dbPost.createdAt),
        datePublished: isoDate(dbPost.createdAt),
        dateModified: isoDate(dbPost.updatedAt),
        relatedServices: [],
      };
    }
  } catch (error) {
    console.error('Loading blog post failed:', error);
  }

  const staticPost = BLOG_POSTS.find((p) => p.slug === slug);
  if (!staticPost) return null;
  return {
    title: staticPost.title,
    excerpt: staticPost.excerpt,
    metaDescription: staticPost.metaDescription,
    content: staticPost.content,
    coverImage: staticPost.image,
    date: staticPost.date,
    datePublished: staticPost.datePublished,
    relatedServices: staticPost.relatedServices,
  };
});

export async function generateStaticParams() {
  let dbSlugs: { slug: string }[] = [];
  try {
    dbSlugs = await prisma.blogPost.findMany({ select: { slug: true }, where: { published: true } });
  } catch (error) {
    console.error('Listing blog posts for static generation failed:', error);
  }
  const slugs = new Set([...dbSlugs.map((p) => p.slug), ...BLOG_POSTS.map((p) => p.slug)]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: withBrand(post.title),
    description: post.metaDescription,
    path: `/blog/${slug}`,
    image: post.coverImage,
    type: 'article',
    publishedTime: post.datePublished,
    modifiedTime: post.dateModified ?? post.datePublished,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  const related = post.relatedServices
    .map((s) => SERVICES.find((x) => x.slug === s))
    .filter((s): s is (typeof SERVICES)[number] => Boolean(s));

  return (
    <main id="main-content" className="min-h-screen bg-white">
      <Header />
      <JsonLd
        data={articleSchema({
          slug,
          title: post.title,
          description: post.metaDescription,
          image: post.coverImage,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
          about: related,
        })}
      />

      <PageHero
        title={post.title}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: post.title }]}
      >
        <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-navy-100">
          <span className="flex items-center gap-2">
            <Calendar aria-hidden="true" className="h-4 w-4" />
            <time dateTime={post.datePublished}>{post.date}</time>
          </span>
          <span className="flex items-center gap-2">
            <Building2 aria-hidden="true" className="h-4 w-4" />
            {SITE_CONFIG.name}
          </span>
        </p>
      </PageHero>

      <article className="py-12 md:py-16">
        <div className="container-custom max-w-3xl">
          <p className="mb-8 text-xl leading-relaxed text-slate-700">{post.excerpt}</p>

          <div className="relative mb-10 aspect-video overflow-hidden rounded-3xl bg-slate-100">
            <Image src={post.coverImage} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" priority />
          </div>

          <ArticleBody content={post.content} />

          {related.length > 0 && (
            <aside aria-labelledby="related-tests" className="mt-10 rounded-2xl border border-slate-200 p-6">
              <h2 id="related-tests" className="mb-4 font-heading text-lg font-bold text-slate-900">Related tests at Qualigen</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3 font-semibold text-slate-900 hover:bg-teal-50 hover:text-teal-800">
                      {s.title}
                      <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-teal-700 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <p className="mt-10 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
            This article is general health information from {SITE_CONFIG.name}, Thoraipakkam, Chennai. It is not a substitute for advice from your own doctor, who can interpret results in the context of your health.
          </p>

          <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-3xl bg-navy-900 p-8 text-white md:flex-row">
            <div>
              <h2 className="font-heading text-2xl font-bold">Due for a checkup?</h2>
              <p className="mt-1 text-navy-100">Book online or call {SITE_CONFIG.phone}.</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link href="/book-appointment" className="btn btn-light">Book a checkup</Link>
              <a href={telHref(SITE_CONFIG.phone)} className="btn btn-outline-light">Call us</a>
            </div>
          </div>

          <Link href="/blog" className="link-arrow mt-10">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to all articles
          </Link>
        </div>
      </article>

      <Footer />
      <MobileStickyBar />
    </main>
  );
}
