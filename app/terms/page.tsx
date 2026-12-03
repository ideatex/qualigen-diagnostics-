import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Terms of Service | Qualigen Diagnostics',
  description: 'Terms for using the Qualigen Diagnostics website and services, including bookings, cancellations, report delivery and our medical disclaimer.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <Header />
      <PageHero
        title="Terms of Service"
        description="Last Updated: October 2025"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms' }]}
      />

      <section className="py-20">
        <div className="container-custom max-w-4xl space-y-8 text-slate-600 leading-relaxed">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                <h2 className="text-2xl font-bold font-heading text-slate-900 mb-4">1. Agreement to Terms</h2>
                <p>
                    These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity (&quot;you&quot;) and Qualigen Diagnostics (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), concerning your access to and use of the website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto (collectively, the &quot;Site&quot;).
                </p>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">2. Intellectual Property Rights</h2>
                <p>
                    Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the &quot;Content&quot;) and the trademarks, service marks, and logos contained therein (the &quot;Marks&quot;) are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
                </p>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">3. Medical Disclaimer</h2>
                <p className="bg-red-50 text-red-800 p-4 rounded-lg border border-red-100 mb-4">
                    <strong>Important:</strong> The information provided on this Site is for general informational purposes only and is not intended as a substitute for professional medical advice, diagnosis, or treatment.
                </p>
                <p>
                    Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this Site.
                </p>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">4. User Representations</h2>
                <p>By using the Site, you represent and warrant that:</p>
                <ul className="list-disc pl-5 space-y-2 mt-2">
                    <li>All registration information you submit will be true, accurate, current, and complete.</li>
                    <li>You will maintain the accuracy of such information and promptly update such registration information as necessary.</li>
                    <li>You have the legal capacity and you agree to comply with these Terms of Service.</li>
                    <li>You will not access the Site through automated or non-human means, whether through a bot, script, or otherwise.</li>
                </ul>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">5. Booking & Cancellations</h2>
                <p>
                    Appointments booked through our website are subject to availability. We reserve the right to reschedule or cancel appointments due to unforeseen circumstances. If you need to cancel or reschedule, please contact us at least 24 hours in advance.
                </p>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">6. Report Delivery</h2>
                <p>
                    We strive to deliver diagnostic reports within the estimated turnaround time. However, delays may occur due to technical reasons or further testing requirements. We are not liable for any consequential damages resulting from delays in report delivery.
                </p>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">7. Modifications and Interruptions</h2>
                <p>
                    We reserve the right to change, modify, or remove the contents of the Site at any time or for any reason at our sole discretion without notice. We will not be liable to you or any third party for any modification, price change, suspension, or discontinuance of the Site.
                </p>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">8. Governing Law</h2>
                <p>
                    These Terms shall be governed by and defined following the laws of India. Qualigen Diagnostics and yourself irrevocably consent that the courts of Chennai, Tamil Nadu shall have exclusive jurisdiction to resolve any dispute which may arise in connection with these terms.
                </p>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">9. Contact Us</h2>
                <p>
                    To resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:
                </p>
                <div className="mt-4 bg-white p-6 rounded-xl border border-slate-200 inline-block">
                    <p className="font-bold text-slate-900">Qualigen Diagnostics</p>
                    <p>4, Venture park, 410, Rajiv Gandhi Salai</p>
                    <p>Chandrasekhar Avenue, Thoraipakkam</p>
                    <p>Tamil Nadu 600097</p>
                    <p className="mt-2">Phone: +91 9962339636</p>
                    <p>Email: info@qualigendiagnostics.in</p>
                </div>
            </div>
        </div>
      </section>

      <Footer />
      <MobileStickyBar />
    </main>
  );
}
