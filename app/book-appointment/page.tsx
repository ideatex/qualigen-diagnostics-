import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { PageHero } from '@/components/PageHero';
import { Suspense } from 'react';
import { Clock, MapPin, Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/data';
import { AppointmentForm } from '@/components/AppointmentForm';
import { telHref, whatsappHref } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Book a Scan or Lab Test Online | Qualigen Diagnostics, Chennai',
  description: 'Book an ultrasound, X-ray, ECHO, ECG, PFT or blood test at Qualigen Diagnostics, Thoraipakkam. Choose a date and time slot online and we will call to confirm.',
  path: '/book-appointment',
});

const STEPS = [
  'Send your request with a preferred date and time slot.',
  'Our team calls you to confirm the slot and share any preparation instructions.',
  'Visit the centre (bring your prescription) or choose home collection for lab tests.',
  'Receive your verified report on WhatsApp or email.',
];

export default function BookAppointmentPage() {
  return (
    <main id="main-content" className="min-h-screen bg-slate-50">
      <Header />
      <PageHero
        title="Book an Appointment"
        description="Schedule your visit online and skip the waiting line. We will call you to confirm."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Book Appointment' }]}
      />

      <div className="container-custom grid grid-cols-1 gap-8 py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:py-16">
        <div>
          <Suspense fallback={<div className="card h-[640px] animate-pulse" aria-hidden="true" />}>
            <AppointmentForm />
          </Suspense>
        </div>

        <aside className="space-y-6">
          <section className="card p-6" aria-labelledby="what-next">
            <h2 id="what-next" className="mb-4 font-heading text-lg font-bold text-slate-900">What happens next</h2>
            <ol className="space-y-4">
              {STEPS.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-800">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          <section className="card p-6" aria-labelledby="contact-info">
            <h2 id="contact-info" className="mb-4 font-heading text-lg font-bold text-slate-900">Visit us</h2>
            <address className="space-y-4 text-sm not-italic text-slate-700">
              <p className="flex gap-3">
                <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-teal-700" />
                <span>{SITE_CONFIG.address}</span>
              </p>
              <p className="flex gap-3">
                <Phone aria-hidden="true" className="h-5 w-5 shrink-0 text-teal-700" />
                <a href={telHref(SITE_CONFIG.phone)} className="font-semibold hover:text-teal-700 hover:underline">{SITE_CONFIG.phone}</a>
              </p>
              <p className="flex gap-3">
                <Clock aria-hidden="true" className="h-5 w-5 shrink-0 text-teal-700" />
                <span>{SITE_CONFIG.workingHours}</span>
              </p>
            </address>
          </section>

          <section className="rounded-2xl bg-navy-900 p-6 text-white">
            <h2 className="mb-2 font-heading text-lg font-bold">Prefer to talk?</h2>
            <p className="mb-5 text-sm text-navy-100">Call or message our front desk for immediate help with bookings.</p>
            <div className="flex flex-col gap-3">
              <a href={telHref(SITE_CONFIG.phone)} className="btn btn-light">
                <Phone aria-hidden="true" className="h-4 w-4" /> Call now
              </a>
              <a
                href={whatsappHref(SITE_CONFIG.whatsapp, 'Hello, I would like to book an appointment.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </section>
        </aside>
      </div>

      <Footer />
      <MobileStickyBar />
    </main>
  );
}
