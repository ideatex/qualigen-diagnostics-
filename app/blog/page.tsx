import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { PageHero } from '@/components/PageHero';
import { BlogCard, type BlogCardPost } from '@/components/BlogCard';
import { prisma } from '@/lib/prisma';
import { BLOG_POSTS } from '@/lib/data';
import { Mail } from 'lucide-react';
import { NewsletterForm } from '@/components/NewsletterForm';
import { formatClinicDate } from '@/lib/validation';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Health Blog: Tests, Scans & Preparation Tips | Qualigen Diagnostics',
  description: 'Plain-language guides from Qualigen Diagnostics, Chennai: preparing for blood tests and scans, understanding reports, thyroid, diabetes and heart health.',
  path: '/blog',
});

const FALLBACK_COVER = '/images/diagnostic-technology.jpg';

async function getDbPosts(): Promise<BlogCardPost[]> {
  try {
    const dbPosts = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
    });
    return dbPosts.map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      date: formatClinicDate(p.createdAt),
      image: p.coverImage || FALLBACK_COVER,
    }));
  } catch (error) {
    // The blog should still render the built-in articles if the database is unreachable.
    console.error('Loading blog posts failed:', error);
    return [];
  }
}

export default async function BlogPage() {
  const dbPosts = await getDbPosts();
  const dbSlugs = new Set(dbPosts.map((p) => p.slug));
  // Newest (database) posts first; skip built-in posts whose slug a DB post already uses.
  const allPosts: BlogCardPost[] = [...dbPosts, ...BLOG_POSTS.filter((p) => !dbSlugs.has(p.slug))];

  return (
    <main id="main-content" className="min-h-screen bg-white">
      <Header />
      <PageHero
        title="Health Blog"
        description="Expert insights on health, wellness, and diagnostics."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />

      <section className="py-14 md:py-20" aria-label="Articles">
        <div className="container-custom">
          {allPosts.length === 0 ? (
            <p className="py-20 text-center text-xl text-slate-500">No articles found. Check back soon!</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {allPosts.map((post) => (
                <BlogCard key={post.slug} post={post} headingLevel="h2" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-slate-200 bg-slate-50 py-14 md:py-20">
        <div className="container-custom">
          <div className="card mx-auto flex max-w-4xl flex-col items-center gap-8 p-8 md:flex-row md:items-start md:p-12">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <Mail aria-hidden="true" className="h-8 w-8" />
            </span>
            <div className="w-full space-y-3 text-center md:text-left">
              <h2 className="font-heading text-2xl font-bold text-slate-900 md:text-3xl">Subscribe to our newsletter</h2>
              <p className="leading-relaxed text-slate-600">
                Get the latest health updates, wellness tips, and diagnostic news delivered straight to your inbox.
              </p>
              <NewsletterForm />
              <p className="text-sm text-slate-500">We respect your privacy. Unsubscribe at any time.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MobileStickyBar />
    </main>
  );
}
