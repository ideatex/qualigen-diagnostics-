'use client';

import { createBlogPost, type BlogPostResult } from "@/app/actions/admin";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AlertCircle, ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function NewBlogPostPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BlogPostResult | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await createBlogPost(new FormData(e.currentTarget));
      if (res.success) {
        router.push('/admin/blog');
        router.refresh();
        return;
      }
      setResult(res);
    } catch {
      setResult({ success: false, message: 'Could not save the post. Your session may have expired – please sign in again.' });
    }
    setLoading(false);
  };

  const err = (name: string) => result?.errors?.[name]?.[0];
  const fieldProps = (name: string) => ({
    id: `post-${name}`,
    name,
    'aria-invalid': err(name) ? true : undefined,
    'aria-describedby': err(name) ? `post-${name}-error` : undefined,
  });
  const fieldError = (name: string) =>
    err(name) ? <p id={`post-${name}-error`} className="field-error">{err(name)}</p> : null;

  return (
    <div>
      <div className="mb-8 flex items-center gap-4">
        <Link
          href="/admin/blog"
          aria-label="Back to blog posts"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:text-slate-900"
        >
          <ArrowLeft aria-hidden="true" className="h-5 w-5" />
        </Link>
        <h1 className="font-heading text-3xl font-bold text-slate-900">New Blog Post</h1>
      </div>

      <div className="card max-w-3xl p-6 md:p-8">
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {result?.message && (
            <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{result.message}</p>
            </div>
          )}

          <div>
            <label htmlFor="post-title" className="field-label">Title</label>
            <input {...fieldProps('title')} type="text" required className="field-input" placeholder="e.g. Understanding Thyroid Function Tests" />
            {fieldError('title')}
          </div>

          <div>
            <label htmlFor="post-excerpt" className="field-label">Excerpt (short description)</label>
            <textarea {...fieldProps('excerpt')} required rows={2} className="field-input" placeholder="A brief summary shown on the blog listing" />
            {fieldError('excerpt')}
          </div>

          <div>
            <label htmlFor="post-coverImage" className="field-label">Cover image</label>
            <input {...fieldProps('coverImage')} type="text" required className="field-input" placeholder="https://… or /images/pathology-lab.jpg" />
            {fieldError('coverImage') ?? (
              <p className="field-hint">An https:// image URL, or the path of an image in the site&apos;s /public folder.</p>
            )}
          </div>

          <div>
            <label htmlFor="post-content" className="field-label">Content</label>
            <textarea {...fieldProps('content')} required rows={14} className="field-input text-[15px] leading-relaxed" placeholder="Write the article here. Leave a blank line between paragraphs." />
            {fieldError('content') ?? (
              <p className="field-hint">
                Start a line with <code>## </code> for a subheading (phrasing it as a question helps search), <code>- </code> for a bullet,
                and write links as <code>[ECG test](/services/ecg-test)</code>.
              </p>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <button type="submit" disabled={loading} className="btn btn-primary rounded-xl px-8">
              <Save aria-hidden="true" className="h-5 w-5" />
              {loading ? 'Publishing…' : 'Publish post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
