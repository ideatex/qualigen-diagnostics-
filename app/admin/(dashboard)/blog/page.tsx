import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, ExternalLink } from "lucide-react";
import { deleteBlogPost } from "@/app/actions/admin";
import { ConfirmDeleteButton } from "@/components/admin/ConfirmDeleteButton";
import { formatClinicDate } from "@/lib/validation";
import { requireAdminPage } from "@/lib/admin-auth";

export const dynamic = 'force-dynamic';

export default async function BlogAdminPage() {
  await requireAdminPage();
  const posts = await prisma.blogPost.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-3xl font-bold text-slate-900">Blog Posts</h1>
        <Link href="/admin/blog/new" className="btn btn-primary btn-sm rounded-lg">
          <Plus aria-hidden="true" className="h-5 w-5" /> New post
        </Link>
      </div>

      <p className="mb-4 text-sm text-slate-500">
        Posts created here appear on the public blog alongside the built-in articles.
      </p>

      <div className="card relative overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <th scope="col" className="p-4 font-semibold">Title</th>
              <th scope="col" className="p-4 font-semibold">Slug</th>
              <th scope="col" className="p-4 font-semibold">Published</th>
              <th scope="col" className="p-4 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {posts.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-8 text-center text-slate-500">
                  No blog posts yet. <Link href="/admin/blog/new" className="font-semibold text-teal-700 underline">Write the first one</Link>.
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id} className="transition-colors hover:bg-slate-50">
                  <td className="p-4">
                    <div className="font-medium text-slate-900">{post.title}</div>
                    <div className="line-clamp-1 text-sm text-slate-500">{post.excerpt}</div>
                  </td>
                  <td className="p-4 font-mono text-sm text-slate-500">{post.slug}</td>
                  <td className="p-4 text-slate-700">{formatClinicDate(post.createdAt)}</td>
                  <td className="p-4">
                    <div className="flex justify-end gap-1">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        aria-label={`View "${post.title}" on the site (opens in a new tab)`}
                        title="View on site"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-teal-50 hover:text-teal-700"
                      >
                        <ExternalLink aria-hidden="true" className="h-4 w-4" />
                      </Link>
                      <ConfirmDeleteButton
                        onDelete={deleteBlogPost.bind(null, post.id)}
                        label={`Delete "${post.title}"`}
                        confirmText={`Delete "${post.title}"? This cannot be undone.`}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
