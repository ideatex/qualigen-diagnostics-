import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SITE_CONFIG } from '@/lib/data';
import { telHref } from '@/lib/utils';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" className="flex flex-grow flex-col items-center justify-center px-4 pb-20 pt-36 text-center">
        <p className="mb-2 font-heading text-7xl font-bold text-teal-100 md:text-9xl" aria-hidden="true">404</p>
        <h1 className="mb-4 font-heading text-3xl font-bold text-slate-900">Page not found</h1>
        <p className="mb-8 max-w-md text-slate-600">
          The page you are looking for might have been moved or is no longer available.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary px-8">Return home</Link>
          <Link href="/services" className="btn btn-secondary px-8">Browse services</Link>
        </div>
        <p className="mt-8 text-sm text-slate-500">
          Need help? Call <a href={telHref(SITE_CONFIG.phone)} className="font-semibold text-teal-700 underline">{SITE_CONFIG.phone}</a>
        </p>
      </main>
      <Footer />
    </div>
  );
}
