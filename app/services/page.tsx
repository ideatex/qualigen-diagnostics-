import { SITE_CONFIG } from '@/lib/data';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { SectionHeading } from '@/components/SectionHeading';
import { PageHero } from '@/components/PageHero';
import { ServicesExplorer } from '@/components/ServicesExplorer';
import { Zap, ShieldCheck, UserCheck, Clock, ArrowRight, CheckCircle2, Home, Building2, Phone, ClipboardList, Info, Droplets, Coffee, MessageCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { telHref, whatsappHref } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { serviceListSchema } from '@/lib/schema';

export const metadata = pageMetadata({
  title: 'Diagnostic Tests & Scans in Thoraipakkam, Chennai | Qualigen',
  description: 'Ultrasound, Doppler, digital X-ray, ECHO, ECG, PFT, blood, thyroid, culture and biopsy tests in Thoraipakkam, Chennai. See report times, preparation and book online.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <Header />
      <JsonLd data={serviceListSchema()} />
      <PageHero
        title="Diagnostic Services in Thoraipakkam, Chennai"
        description="Ultrasound, Doppler, digital X-ray, ECHO, ECG, PFT and a full clinical laboratory under one roof on OMR. Check what each test involves, how to prepare and when reports are ready."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/book-appointment" className="btn btn-light">Book an appointment</Link>
          <a href={telHref(SITE_CONFIG.phone)} className="btn btn-outline-light">
            <Phone aria-hidden="true" className="h-4 w-4" /> Ask about a test
          </a>
        </div>
      </PageHero>

      {/* Test & service listing */}
      <section className="bg-slate-50 py-14 md:py-20">
        <div className="container-custom">
          <SectionHeading
            title="All Diagnostic Services"
            subtitle="What we offer"
            description="Filter by category or search for a specific test to see what it covers, how long reports take, and book directly."
            centered={false}
          />
          <ServicesExplorer />
        </div>
      </section>

      {/* Technology & Equipment Section */}
      <section className="py-16 md:py-24">
        <div className="container-custom grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              title="State-of-the-Art Technology"
              subtitle="Our equipment"
              description="We invest in the latest medical imaging and diagnostic technology to ensure the highest accuracy for your reports."
              centered={false}
              className="mb-8"
            />
            <ul className="grid gap-6 sm:grid-cols-2">
              {[
                { icon: Zap, title: "Advanced Ultrasound", desc: "High-definition 3D/4D imaging for clear visualization." },
                { icon: ShieldCheck, title: "Low-Radiation X-Ray", desc: "Digital radiography that prioritizes patient safety." },
                { icon: Clock, title: "Automated Analyzers", desc: "High-throughput lab equipment for faster results." },
                { icon: UserCheck, title: "Expert Technicians", desc: "Certified professionals handling every procedure." }
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <item.icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="mb-1 font-bold text-slate-900">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200 lg:aspect-square">
            <Image
              src="/images/diagnostic-technology.jpg"
              alt="Clinician reviewing a digital cardiac analysis display"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white md:bottom-8 md:left-8 md:right-8">
              <p className="mb-1 font-heading text-2xl font-bold">Precision in every pixel.</p>
              <p className="text-navy-100">Our digital X-ray and ultrasound systems provide unmatched clarity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Home Collection Section */}
      <section id="home-collection" className="scroll-mt-24 bg-teal-50 py-16 md:py-24">
        <div className="container-custom grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src="/images/hormone-assay.jpg"
                alt="Phlebotomist holding a collected blood sample tube"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lg md:right-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                <Clock aria-hidden="true" className="h-5 w-5" />
              </span>
              <p className="text-sm font-bold text-slate-900">Most reports within 24 hours</p>
            </div>
          </div>

          <div className="space-y-7 lg:pl-8">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-teal-800">
              <Home aria-hidden="true" className="h-4 w-4" />
              Convenience at your doorstep
            </p>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-slate-900 md:text-4xl">
              Home Sample Collection Services
            </h2>

            <p className="text-lg leading-relaxed text-slate-700">
              Experience hassle-free diagnostics without leaving your home. Our certified phlebotomists ensure a safe, sterile, and professional sample collection process for all your lab needs.
            </p>

            <ul className="grid gap-5 sm:grid-cols-2">
              {[
                { title: "Safe & Sterile", desc: "Using high-quality single-use kits." },
                { title: "Expert Phlebotomists", desc: "Trained professionals for painless collection." },
                { title: "Digital Reports", desc: "Delivered directly to your WhatsApp." },
                { title: "Within ~10 km", desc: "Thoraipakkam, Perungudi, Pallikaranai, Sholinganallur, Velachery and nearby areas." }
              ].map((item) => (
                <li key={item.title} className="flex gap-3">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-0.5 text-sm text-slate-600">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <a href={telHref(SITE_CONFIG.phone)} className="btn btn-primary px-8">
                <Phone aria-hidden="true" className="h-5 w-5" /> Book collection by phone
              </a>
              <a
                href={whatsappHref(SITE_CONFIG.whatsapp, 'Hello, I would like to book a home sample collection.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary px-8"
              >
                <MessageCircle aria-hidden="true" className="h-5 w-5 text-[#128C7E]" /> WhatsApp enquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Test Preparation Guide */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <SectionHeading
            title="General Preparation Guide"
            subtitle="Patient instructions"
            description="To ensure the most accurate results, please follow these general guidelines before your visit."
          />

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Coffee, title: "Fasting Requirements", desc: "8-12 hours of fasting is required for tests like Lipid Profile and Fasting Blood Sugar. You can drink plain water." },
              { icon: Droplets, title: "Hydration", desc: "Drink plenty of water before an Ultrasound (Pelvis/Abdomen) to ensure a full bladder for clearer imaging." },
              { icon: Info, title: "Medications", desc: "Inform our staff about any regular medications you are taking, especially for thyroid or diabetes tests." },
              { icon: ClipboardList, title: "What to Bring", desc: "Carry your doctor's prescription and any previous diagnostic reports or medical history for reference." }
            ].map((item) => (
              <li key={item.title} className="card p-6">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <item.icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mb-2 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-3xl bg-navy-900 p-8 text-white md:flex-row md:p-10">
            <div className="max-w-2xl text-center md:text-left">
              <h3 className="mb-2 font-heading text-2xl font-bold">Specific test instructions?</h3>
              <p className="text-navy-100">Some tests like PFT or Hormone Assays have very specific timing and requirements. Not sure how to prepare?</p>
            </div>
            <a href={telHref(SITE_CONFIG.phone)} className="btn btn-light shrink-0 px-8">
              <Phone aria-hidden="true" className="h-4 w-4" /> Call for guidance
            </a>
          </div>
        </div>
      </section>

      {/* Corporate Services */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 md:py-24">
        <div className="container-custom grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              title="Corporate Health Solutions"
              subtitle="For businesses"
              description="Empower your workforce with our comprehensive corporate wellness and diagnostic tie-ups."
              centered={false}
              className="mb-8"
            />
            <ul className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "Annual Health Checkups", desc: "Tailored health screening packages for employees." },
                { title: "Pre-Employment Screening", desc: "Fast and accurate verification for new hires." },
                { title: "On-site Camps", desc: "Diagnostic and wellness camps at your workplace." },
                { title: "Insurance Tie-ups", desc: "Direct billing and cashless facility for major insurers." }
              ].map((item) => (
                <li key={item.title} className="card flex gap-4 p-5">
                  <Building2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                  <div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn mt-8 bg-navy-800 px-8 text-white hover:bg-navy-700">
              Inquire for corporate tie-up <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200">
              <Image src="/images/corporate-health-checkup.jpg" alt="Digital health records on a laptop for corporate health checkups" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
            <div className="absolute -bottom-6 left-4 max-w-xs rounded-2xl bg-white p-5 shadow-lg md:left-auto md:right-6">
              <p className="font-heading text-xl font-bold text-teal-800">50+ Companies</p>
              <p className="mt-1 text-sm text-slate-600">Trust us for their employee health and diagnostic needs.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MobileStickyBar />
    </main>
  );
}
