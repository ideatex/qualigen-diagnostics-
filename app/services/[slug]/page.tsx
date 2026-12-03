import { SERVICES, SITE_CONFIG } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { PageHero } from '@/components/PageHero';
import { FaqList } from '@/components/FaqList';
import { CheckCircle2, Clock, Calendar, Phone, ArrowRight, ClipboardList } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ServiceCard } from '@/components/ServiceCard';
import { telHref } from '@/lib/utils';
import { JsonLd } from '@/components/JsonLd';
import { pageMetadata, withBrand } from '@/lib/seo';
import { faqSchema, servicePageSchema } from '@/lib/schema';

/** Question-style heading for the "at a glance" answer block. */
const GLANCE_HEADINGS: Record<string, string> = {
  echo: 'What is an ECHO (echocardiogram)?',
  'ecg-test': 'What is an ECG (electrocardiogram)?',
  'pft-test': 'What is a PFT (lung function test)?',
  'diabetology-consultation': 'What happens in a diabetology consultation?',
  'biochemistry-lab-tests': 'What are biochemistry lab tests?',
  'microbiology-testing': 'What is microbiology testing?',
  'pathology-services': 'What do pathology services include?',
};

function glanceHeading(slug: string, title: string) {
  return GLANCE_HEADINGS[slug] ?? `What is ${/^[AEIOU]/.test(title) ? 'an' : 'a'} ${title}?`;
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata({
    title: withBrand(`${service.title} in Thoraipakkam, Chennai`),
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    image: service.image,
    imageAlt: `${service.title} at Qualigen Diagnostics, Thoraipakkam`,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  // Prefer related services from the same category, then fill with others.
  const related = [
    ...SERVICES.filter((s) => s.slug !== slug && s.category === service.category),
    ...SERVICES.filter((s) => s.slug !== slug && s.category !== service.category),
  ].slice(0, 3);

  return (
    <main id="main-content" className="min-h-screen bg-white">
      <Header />
      <JsonLd data={servicePageSchema(service)} />
      <JsonLd data={faqSchema(service.faqs, `/services/${service.slug}`)} />

      <PageHero
        title={service.title}
        description={service.shortDesc}
        eyebrow={service.category}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: service.title }]}
      />

      <div className="container-custom grid gap-10 py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12 lg:py-16">
        <div className="space-y-12">
          {/* At a glance: short factual answers to the most common questions */}
          <section aria-labelledby="glance" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-8">
            <h2 id="glance" className="mb-3 font-heading text-xl font-bold text-slate-900">
              {glanceHeading(service.slug, service.title)}
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-slate-700">{service.summary}</p>
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold text-slate-500">Also called</dt>
                <dd className="text-slate-900">{service.alternateNames.join(', ')}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-slate-500">How long it takes</dt>
                <dd className="text-slate-900">{service.duration}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-slate-500">Report ready</dt>
                <dd className="text-slate-900">{service.tat}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-slate-500">Where</dt>
                <dd className="text-slate-900">
                  {SITE_CONFIG.name}, OMR, Thoraipakkam, Chennai ·{' '}
                  <Link href="/contact" className="font-semibold text-teal-700 underline-offset-4 hover:underline">Directions</Link>
                </dd>
              </div>
            </dl>
          </section>

          {/* Overview */}
          <section aria-labelledby="overview" className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-start">
            <div>
              <h2 id="overview" className="mb-4 font-heading text-2xl font-bold text-slate-900">Overview</h2>
              <p className="text-lg leading-relaxed text-slate-700">{service.longDesc}</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
              <Image src={service.image} alt={`${service.title} at Qualigen Diagnostics`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 30vw" priority />
            </div>
          </section>

          {/* Features & Benefits */}
          <div className="grid gap-6 md:grid-cols-2">
            <section className="card p-6" aria-labelledby="features">
              <h2 id="features" className="mb-4 font-heading text-lg font-bold text-slate-900">What we offer</h2>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-slate-700">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-teal-100 bg-teal-50 p-6" aria-labelledby="benefits">
              <h2 id="benefits" className="mb-4 font-heading text-lg font-bold text-teal-900">Benefits</h2>
              <ul className="space-y-3">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-teal-900">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Preparation */}
          <section aria-labelledby="prep" className="rounded-2xl border-l-4 border-navy-600 bg-navy-50 p-6 md:p-8">
            <h2 id="prep" className="mb-5 flex items-center gap-2 font-heading text-xl font-bold text-navy-900">
              <ClipboardList aria-hidden="true" className="h-5 w-5" />
              How to prepare: {service.title}
            </h2>
            <ol className="space-y-3">
              {service.prep.map((item, i) => (
                <li key={item} className="flex items-start gap-3 text-slate-800">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-navy-700 ring-1 ring-navy-200">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-slate-600">Instructions can vary with the exact test your doctor has asked for. We confirm them when you book.</p>
          </section>

          {/* FAQs */}
          <section aria-labelledby="faqs">
            <h2 id="faqs" className="mb-5 font-heading text-2xl font-bold text-slate-900">{service.title}: common questions</h2>
            <FaqList items={service.faqs} defaultOpenFirst />
          </section>
        </div>

        {/* Sidebar */}
        <aside>
          <div className="card space-y-6 p-6 lg:sticky lg:top-28">
            <div>
              <h2 className="mb-1.5 text-sm font-semibold text-slate-500">Report turnaround</h2>
              <p className="flex items-start gap-2 font-semibold text-slate-900">
                <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                {service.tat}
              </p>
            </div>
            <div className="border-t border-slate-100 pt-6">
              <h2 className="mb-4 font-heading text-lg font-bold text-slate-900">Book this service</h2>
              <div className="space-y-3">
                <Link href={`/book-appointment?service=${service.slug}`} className="btn btn-primary w-full rounded-xl">
                  <Calendar aria-hidden="true" className="h-4 w-4" />
                  Book appointment
                </Link>
                <a href={telHref(SITE_CONFIG.phone)} className="btn btn-secondary w-full rounded-xl">
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call {SITE_CONFIG.phone}
                </a>
              </div>
              <p className="mt-4 text-sm text-slate-500">{SITE_CONFIG.workingHours}</p>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Services */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 md:py-20" aria-labelledby="related">
        <div className="container-custom">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="related" className="mb-2 font-heading text-3xl font-bold text-slate-900">Related services</h2>
              <p className="text-lg text-slate-600">Explore our other diagnostic and imaging facilities.</p>
            </div>
            <Link href="/services" className="link-arrow">
              View all services <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((s) => (
              <ServiceCard key={s.slug} title={s.title} description={s.shortDesc} icon={s.icon} slug={s.slug} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <MobileStickyBar />
    </main>
  );
}
