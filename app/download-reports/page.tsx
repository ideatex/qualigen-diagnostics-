import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { PageHero } from '@/components/PageHero';
import { ReportRequestForm } from '@/components/ReportRequestForm';
import { SITE_CONFIG } from '@/lib/data';
import { telHref, whatsappHref } from '@/lib/utils';
import { Clock, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Get Your Lab & Scan Reports | Qualigen Diagnostics',
  description: 'How Qualigen Diagnostics sends reports by WhatsApp or email, typical turnaround times for each test, and how to request a copy of your report.',
  path: '/download-reports',
});

const TURNAROUND = [
  { test: 'X-Ray & ECG', time: 'Immediate' },
  { test: 'Ultrasound', time: 'Usually within 30 minutes' },
  { test: 'Routine blood tests', time: '6–8 hours' },
  { test: 'Hormone assays', time: 'Same or next day' },
  { test: 'Cultures (microbiology)', time: '48–72 hours' },
];

export default function DownloadReportsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-slate-50">
      <Header />
      <PageHero
        title="Get your reports"
        description="Reports are sent to your registered WhatsApp number or email as soon as they are verified by our doctors. Missed it or need another copy? Request it below."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Reports' }]}
      />

      <div className="container-custom grid grid-cols-1 gap-8 py-12 lg:grid-cols-[1.6fr_1fr] lg:py-16">
        <ReportRequestForm />

        <aside className="space-y-6">
          <section className="card p-6" aria-labelledby="tat-heading">
            <h2 id="tat-heading" className="mb-4 flex items-center gap-2 font-heading text-lg font-bold text-slate-900">
              <Clock aria-hidden="true" className="h-5 w-5 text-teal-700" />
              Typical turnaround
            </h2>
            <table className="w-full text-sm">
              <caption className="sr-only">Typical report turnaround times by test</caption>
              <tbody className="divide-y divide-slate-100">
                {TURNAROUND.map((row) => (
                  <tr key={row.test}>
                    <th scope="row" className="py-2.5 pr-4 text-left font-medium text-slate-700">{row.test}</th>
                    <td className="py-2.5 text-right text-slate-600">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="card p-6" aria-labelledby="privacy-heading">
            <h2 id="privacy-heading" className="mb-2 flex items-center gap-2 font-heading text-lg font-bold text-slate-900">
              <ShieldCheck aria-hidden="true" className="h-5 w-5 text-teal-700" />
              Your privacy
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Medical reports are confidential. We verify every request against the details registered at your visit before sending anything.
            </p>
          </section>

          <section className="rounded-2xl bg-navy-900 p-6 text-white">
            <h2 className="mb-2 font-heading text-lg font-bold">Need it urgently?</h2>
            <p className="mb-5 text-sm text-navy-100">Our front desk can help during working hours ({SITE_CONFIG.workingHours}).</p>
            <div className="flex flex-col gap-3">
              <a href={telHref(SITE_CONFIG.phone)} className="btn btn-light">
                <Phone aria-hidden="true" className="h-4 w-4" /> Call {SITE_CONFIG.phone}
              </a>
              <a
                href={whatsappHref(SITE_CONFIG.whatsapp, 'Hello, I would like a copy of my diagnostic report.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" /> WhatsApp us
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
