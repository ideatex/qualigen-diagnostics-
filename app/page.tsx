import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { HeroSection } from '@/components/HeroSection';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCard } from '@/components/ServiceCard';
import { TestimonialCard } from '@/components/TestimonialCard';
import { BlogCard } from '@/components/BlogCard';
import { SERVICES, TESTIMONIALS, PARTNERS, BLOG_POSTS, SITE_CONFIG, AREAS_SERVED } from '@/lib/data';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Activity, CalendarCheck, FileText, ClipboardCheck, Shield, MessageCircle, MapPin, Clock, Phone, Home as HomeIcon } from 'lucide-react';
import Image from 'next/image';
import { telHref, whatsappHref } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Qualigen Diagnostics | Diagnostic Centre in Thoraipakkam, OMR Chennai',
  description: 'Ultrasound, Doppler, digital X-ray, ECHO, ECG, PFT and blood tests at Qualigen Diagnostics, OMR, Thoraipakkam. Open Mon–Sat 7 AM–9 PM, with home sample collection.',
  path: '/',
});

const STATS = [
  { label: 'Happy Patients', value: '10k+' },
  { label: 'Expert Doctors', value: '15+' },
  { label: 'Years of Trust', value: '15+' },
  { label: 'Test Parameters', value: '500+' },
];

const STEPS = [
  { icon: CalendarCheck, title: "Book Appointment", desc: "Online or via phone" },
  { icon: Activity, title: "Visit Center", desc: "Or home collection" },
  { icon: ClipboardCheck, title: "Get Tested", desc: "Safe & hygienic" },
  { icon: FileText, title: "Digital Report", desc: "WhatsApp / email" },
];

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <Header />

      <HeroSection />

      {/* Stats */}
      <section aria-label="Qualigen in numbers" className="bg-navy-900 py-10 md:py-12">
        <dl className="container-custom grid grid-cols-2 gap-8 text-center text-white md:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm font-medium text-navy-100 md:text-base">{stat.label}</dt>
              <dd className="font-heading text-3xl font-bold md:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container-custom">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
            <SectionHeading
              title="Our Diagnostic Services"
              subtitle="Comprehensive care"
              description="We offer a wide range of advanced diagnostic imaging and pathology services under one roof."
              centered={false}
              className="mb-0"
            />
            <Link href="/services" className="btn btn-secondary">
              View all {SERVICES.length} services <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                description={service.shortDesc}
                icon={service.icon}
                slug={service.slug}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="container-custom grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 lg:aspect-square">
              <Image
                src="/images/lab-sample-tubes.jpg"
                alt="Labelled blood sample tubes in a rack, ready for analysis"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              title="Why Choose Qualigen?"
              subtitle="The Qualigen advantage"
              description="We combine cutting-edge technology with compassionate care to deliver the most accurate diagnostic results."
              centered={false}
              className="mb-8"
            />

            <ul className="space-y-4">
              {[
                "Advanced 4D Ultrasound & Digital X-Ray Technology",
                "Quality Assured Clinical Laboratory",
                "Experienced Radiologists & Pathologists",
                "Strict Hygiene & Sterilization Protocols",
                "Digital Reports via WhatsApp & Email"
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-teal-600" />
                  <span className="text-lg font-medium text-slate-800">{item}</span>
                </li>
              ))}
            </ul>

            <Link href="/about" className="link-arrow mt-8">
              Learn more about us <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-slate-200 py-16 md:py-24">
        <div className="container-custom">
          <SectionHeading
            title="How It Works"
            subtitle="Simple process"
            description="Get your tests done in 4 simple steps."
          />

          <div className="relative">
          <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-0.5 bg-teal-100 lg:block" />
          <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="relative text-center">
                <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-teal-100 bg-white text-teal-700 shadow-sm">
                  <step.icon aria-hidden="true" className="h-8 w-8" />
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-navy-700 text-xs font-bold text-white ring-4 ring-white">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mb-1 font-heading text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="text-slate-600">{step.desc}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* Insurance Partners */}
      <section className="border-y border-slate-200 bg-slate-50 py-14">
        <div className="container-custom">
          <div className="mb-8 text-center">
            <h2 className="mb-2 font-heading text-2xl font-bold text-slate-900">Insurance &amp; Corporate Partners</h2>
            <p className="text-slate-600">We accept major health insurance and TPA cards for a hassle-free experience.</p>
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {PARTNERS.map((partner) => (
              <li key={partner} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5">
                <Shield aria-hidden="true" className="h-4 w-4 text-teal-600" />
                <span className="text-sm font-semibold text-slate-700 md:text-base">{partner}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <SectionHeading
            title="Patient Stories"
            subtitle="Testimonials"
            description="Here's what our patients say about their experience at Qualigen Diagnostics."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.id} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* Health Blog */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container-custom">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-12">
            <SectionHeading
              title="Latest Health Tips"
              subtitle="From our blog"
              description="Expert advice and health insights from our medical professionals."
              centered={false}
              className="mb-0"
            />
            <Link href="/blog" className="link-arrow">
              Read all articles <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Visit us: local information in plain text for patients and search engines */}
      <section className="border-t border-slate-200 py-16 md:py-20">
        <div className="container-custom grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <SectionHeading
              title="Diagnostic centre on OMR, Thoraipakkam"
              subtitle="Visit us"
              description="Qualigen Diagnostics is on Rajiv Gandhi Salai (OMR) in Thoraipakkam, between Perungudi and Sholinganallur. Scans, heart and lung tests, and blood tests are done at the same centre, so most patients finish in one visit."
              centered={false}
              className="mb-6"
            />
            <h3 className="mb-3 font-heading text-lg font-bold text-slate-900">Home sample collection near you</h3>
            <p className="mb-4 text-slate-600">
              We collect blood and urine samples at home within about 10 km of the centre, including:
            </p>
            <ul className="flex flex-wrap gap-2">
              {AREAS_SERVED.map((area) => (
                <li key={area} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-700">{area}</li>
              ))}
            </ul>
            <Link href="/services#home-collection" className="link-arrow mt-6">
              How home collection works <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
          </div>

          <address className="card space-y-5 p-6 not-italic md:p-8">
            <p className="flex items-start gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
              <span><span className="block font-semibold text-slate-900">{SITE_CONFIG.name}</span><span className="text-slate-600">{SITE_CONFIG.address}</span></span>
            </p>
            <p className="flex items-start gap-3">
              <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
              <span className="text-slate-700">{SITE_CONFIG.workingHours}</span>
            </p>
            <p className="flex items-start gap-3">
              <Phone aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
              <a href={telHref(SITE_CONFIG.phone)} className="font-semibold text-slate-900 hover:text-teal-700 hover:underline">{SITE_CONFIG.phone}</a>
            </p>
            <p className="flex items-start gap-3">
              <HomeIcon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
              <span className="text-slate-700">Home sample collection within ~10 km</span>
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <a href={SITE_CONFIG.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm flex-1">Get directions</a>
              <Link href="/contact" className="btn btn-secondary btn-sm flex-1">Contact &amp; FAQs</Link>
            </div>
          </address>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-3xl bg-teal-700 px-6 py-12 text-center text-white md:px-12 md:py-16">
            <svg aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 opacity-15" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="14" />
            </svg>
            <svg aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 opacity-15" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="80" stroke="white" strokeWidth="14" />
            </svg>
            <div className="relative mx-auto max-w-3xl space-y-6">
              <h2 className="font-heading text-3xl font-bold leading-tight md:text-5xl">Ready to prioritize your health?</h2>
              <p className="mx-auto max-w-2xl text-lg text-teal-50 md:text-xl">
                Book your appointment today or visit us for a walk-in consultation. We are open from 7:00 AM to 9:00 PM.
              </p>
              <div className="flex flex-col justify-center gap-3 pt-2 sm:flex-row">
                <Link href="/book-appointment" className="btn bg-white px-10 py-4 text-lg text-teal-800 hover:bg-teal-50">
                  Book Appointment
                </Link>
                <a
                  href={whatsappHref(SITE_CONFIG.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light px-10 py-4 text-lg"
                >
                  <MessageCircle aria-hidden="true" className="h-5 w-5" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MobileStickyBar />
    </main>
  );
}
