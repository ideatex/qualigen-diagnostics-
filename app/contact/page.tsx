import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { SectionHeading } from '@/components/SectionHeading';
import { PageHero } from '@/components/PageHero';
import { FaqList } from '@/components/FaqList';
import { ContactForm } from '@/components/ContactForm';
import { SITE_CONFIG, FAQ_ITEMS } from '@/lib/data';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter, AlertTriangle, ExternalLink } from 'lucide-react';
import { telHref } from '@/lib/utils';
import { pageMetadata } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { faqSchema } from '@/lib/schema';

export const metadata = pageMetadata({
  title: 'Contact & Directions | Qualigen Diagnostics, Thoraipakkam OMR',
  description: 'Find Qualigen Diagnostics at Venture Park, Rajiv Gandhi Salai (OMR), Thoraipakkam, Chennai 600097. Call +91 99623 39636. Open Mon–Sat, 7 AM–9 PM.',
  path: '/contact',
});

const DIRECTIONS_URL = SITE_CONFIG.mapsUrl;

export default function ContactPage() {
  const contactItems = [
    {
      icon: MapPin,
      title: 'Our location',
      body: (
        <>
          <p className="leading-relaxed">{SITE_CONFIG.address}</p>
          <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="link-arrow mt-2 text-sm">
            Get directions <ExternalLink aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </>
      ),
    },
    {
      icon: Phone,
      title: 'Phone',
      body: (
        <p className="flex flex-col gap-1">
          <a href={telHref(SITE_CONFIG.phone)} className="font-semibold hover:text-teal-700 hover:underline">{SITE_CONFIG.phone}</a>
          {SITE_CONFIG.phone2 && (
            <a href={telHref(SITE_CONFIG.phone2)} className="font-semibold hover:text-teal-700 hover:underline">{SITE_CONFIG.phone2}</a>
          )}
        </p>
      ),
    },
    {
      icon: Mail,
      title: 'Email',
      body: (
        <a href={`mailto:${SITE_CONFIG.email}`} className="break-all font-semibold hover:text-teal-700 hover:underline">{SITE_CONFIG.email}</a>
      ),
    },
    {
      icon: Clock,
      title: 'Working hours',
      body: (
        <>
          <p>{SITE_CONFIG.workingHours}</p>
          <p className="mt-1 text-sm text-slate-500">Sunday: 8:00 AM - 2:00 PM</p>
        </>
      ),
    },
  ];

  return (
    <main id="main-content" className="min-h-screen bg-white">
      <Header />
      <PageHero
        title="Contact Qualigen Diagnostics"
        description="Call, WhatsApp or visit us at Venture Park on Rajiv Gandhi Salai (OMR), Thoraipakkam, Chennai, for appointments, test questions and reports."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <section className="py-14 md:py-20">
        <div className="container-custom grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          {/* Contact Info */}
          <div>
            <h2 className="mb-3 font-heading text-3xl font-bold text-slate-900">Get in touch</h2>
            <p className="mb-8 text-lg text-slate-600">
              Have a question about a test or need to book an appointment? Reach out by phone, email, or visit our centre.
            </p>

            <ul className="space-y-6">
              {contactItems.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 text-slate-700">
                    <h3 className="mb-1 font-bold text-slate-900">{title}</h3>
                    {body}
                  </div>
                </li>
              ))}
            </ul>

            {/* Urgent */}
            <div className="mt-10 rounded-2xl border border-red-200 bg-red-50 p-6">
              <h3 className="mb-2 flex items-center gap-2 font-heading text-lg font-bold text-slate-900">
                <AlertTriangle aria-hidden="true" className="h-5 w-5 text-red-700" />
                Urgent requirements?
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-slate-700">
                For urgent diagnostic needs or report requirements, call our priority desk during working hours. For a medical emergency, call 108 or go to the nearest hospital.
              </p>
              <a href={telHref(SITE_CONFIG.phone)} className="text-lg font-bold text-red-800 underline-offset-4 hover:underline">
                {SITE_CONFIG.phone}
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <ContactForm />
        </div>
      </section>

      {/* Map Section */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 md:py-20" aria-labelledby="map-heading">
        <div className="container-custom">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="map-heading" className="font-heading text-3xl font-bold text-slate-900">Find us on the map</h2>
              <p className="mt-2 text-slate-600">Venture Park, Rajiv Gandhi Salai (OMR), Thoraipakkam.</p>
            </div>
            <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Get directions <ExternalLink aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>
          </div>
          <div className="relative h-[360px] overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 md:h-[460px]">
            <iframe
              title={`Map showing the location of ${SITE_CONFIG.name}`}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1944.375!2d80.2326784!3d12.9341922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d7053a6ff15%3A0x3f66858e1bfec47!2sQualigen%20Diagnostics!5e0!3m2!1sen!2sin!4v1711710000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-14 md:py-20">
        <div className="container-custom max-w-3xl">
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="FAQ"
            description="Find answers to common questions about our services and appointments."
          />
          <JsonLd data={faqSchema(FAQ_ITEMS, '/contact')} />
          <FaqList items={FAQ_ITEMS} defaultOpenFirst />
        </div>
      </section>

      {/* Social */}
      <section className="pb-16 md:pb-24">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy-900 p-8 text-white md:flex-row md:items-center md:p-10">
            <div className="max-w-xl">
              <h2 className="mb-2 font-heading text-2xl font-bold">Follow our journey</h2>
              <p className="text-navy-100">
                Stay updated with the latest health tips, diagnostic advancements, and centre updates.
              </p>
            </div>
            <ul className="flex gap-3" aria-label="Social media">
              {[
                { icon: Facebook, label: "Facebook", href: SITE_CONFIG.social.facebook },
                { icon: Instagram, label: "Instagram", href: SITE_CONFIG.social.instagram },
                { icon: Twitter, label: "X (Twitter)", href: SITE_CONFIG.social.twitter }
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-teal-600"
                  >
                    <social.icon aria-hidden="true" className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Footer />
      <MobileStickyBar />
    </main>
  );
}
