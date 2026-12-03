import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy Policy | Qualigen Diagnostics',
  description: 'How Qualigen Diagnostics collects, uses and protects your personal and medical information, and how to contact us about your data.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <Header />
      <PageHero
        title="Privacy Policy"
        description="Last Updated: October 2025"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
      />

      <section className="py-20">
        <div className="container-custom max-w-4xl space-y-8 text-slate-600 leading-relaxed">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                <h2 className="text-2xl font-bold font-heading text-slate-900 mb-4">1. Introduction</h2>
                <p>
                    Qualigen Diagnostics (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our diagnostic services.
                </p>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">2. Information We Collect</h2>
                <p className="mb-4">We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Personal Data:</strong> Personally identifiable information, such as your name, shipping address, email address, and telephone number, that you voluntarily give to us when you register with the Site or when you choose to participate in various activities related to the Site.</li>
                    <li><strong>Health Data:</strong> Information related to your health status, test results, and medical history necessary for providing diagnostic services.</li>
                    <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, your access times, and the pages you have viewed directly before and after accessing the Site.</li>
                </ul>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">3. Use of Your Information</h2>
                <p className="mb-4">Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:</p>
                <ul className="list-disc pl-5 space-y-2">
                    <li>Generate and deliver your diagnostic reports.</li>
                    <li>Schedule appointments and send reminders.</li>
                    <li>Email you regarding your account or order.</li>
                    <li>Respond to customer service requests.</li>
                    <li>Improve our services and website functionality.</li>
                </ul>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">4. Disclosure of Your Information</h2>
                <p>
                    We may share information we have collected about you in certain situations. Your information may be disclosed as follows:
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-4">
                    <li><strong>By Law or to Protect Rights:</strong> If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others, we may share your information as permitted or required by any applicable law, rule, or regulation.</li>
                    <li><strong>Third-Party Service Providers:</strong> We may share your information with third parties that perform services for us or on our behalf, including data analysis, email delivery, hosting services, customer service, and marketing assistance.</li>
                </ul>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">5. Security of Your Information</h2>
                <p>
                    We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
                </p>
            </div>

            <div>
                <h2 className="text-xl font-bold font-heading text-slate-900 mb-3">6. Contact Us</h2>
                <p>
                    If you have questions or comments about this Privacy Policy, please contact us at:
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
