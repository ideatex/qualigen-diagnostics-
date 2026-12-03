import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { SectionHeading } from '@/components/SectionHeading';
import { Heart, Eye, Target, Microscope, ShieldCheck, Zap, Activity, GraduationCap, Medal, Star } from 'lucide-react';
import Image from 'next/image';
import aboutImg from '../_assets/about.jpeg';
import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About Qualigen Diagnostics | Dr. K.P. Dinakaran, Thoraipakkam',
  description: 'Qualigen Diagnostics in Thoraipakkam, Chennai is led by Dr. K.P. Dinakaran, MD (Physician), with 23+ years of experience. Our story, facilities and recognitions.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <Header />
      <PageHero
        title="About Qualigen Diagnostics"
        eyebrow="A Unit of Kinam Medical Care Pvt. Ltd."
        description="A diagnostic and imaging centre on OMR, Thoraipakkam, led by Dr. K.P. Dinakaran, MD, and committed to accurate, timely reports."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      <section id="dr-dinakaran" className="py-20 overflow-hidden">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
                <div>
                    <SectionHeading 
                        title="Our Story & Leadership" 
                        subtitle="About Qualigen"
                        description="Qualigen Diagnostics was founded with a simple yet powerful vision: to provide accessible, accurate, and advanced diagnostic services to the people of Chennai."
                        centered={false}
                        className="mb-6"
                    />
                    <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
                        <p>
                            Led by <strong>Dr. K.P. Dinakaran</strong>, a highly experienced general physician with over 23 years of dedicated service. Dr. Dinakaran completed his <strong>MD - Physician</strong> from RSMU, Russia in 2003 and has since been a pillar of healthcare in the Thoraipakkam community.
                        </p>
                        <p>
                            Under his expert guidance, Qualigen Diagnostics has established itself as a trusted center for precision and care. We understand that accurate diagnosis is the first step towards effective treatment, which is why we combine clinical expertise with state-of-the-art diagnostic technology.
                        </p>
                        <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-r-2xl italic text-slate-700">
                            &quot;Accuracy in diagnostics is not just about technology; it&apos;s about the lives we impact with every report. At Qualigen, we treat every patient like family.&quot;
                            <p className="mt-2 font-bold not-italic text-slate-900">— Dr. K.P. Dinakaran, MD</p>
                        </div>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                    {[
                      { icon: GraduationCap, text: "MD - Physician (RSMU)" },
                      { icon: Medal, text: "23+ Years Experience" },
                      { icon: Microscope, text: "Advanced Technology" },
                      { icon: Heart, text: "Patient-Centric Care" }
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100 shadow-sm">
                            <item.icon className="w-5 h-5 text-teal-600" />
                            <span className="text-slate-800 font-bold text-sm">{item.text}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div className="relative">
                 <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-3xl bg-slate-100 lg:max-w-none">
                    <Image 
                        src={aboutImg}
                        alt="Dr. K.P. Dinakaran, MD, who leads Qualigen Diagnostics"
                        fill
                        className="object-cover object-top"
                        placeholder="blur"
                        sizes="(max-width: 1024px) 28rem, 40vw"
                    />
                 </div>
                 <div className="absolute -bottom-6 right-4 hidden max-w-xs rounded-2xl border border-slate-100 bg-white p-6 shadow-lg md:block lg:-right-6">
                    <Star className="w-10 h-10 text-amber-400 mb-4" />
                    <p className="text-slate-900 font-bold text-xl leading-tight">Trusted by 10,000+ Patients</p>
                    <p className="text-slate-500 text-sm mt-2">Our commitment to quality has made us a preferred choice in Chennai.</p>
                 </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 bg-slate-50 border-y border-slate-100">
        <div className="container-custom">
            <SectionHeading 
                title="Collaborations" 
                subtitle="Our Partners"
                description="Proudly associated with leading healthcare providers."
                centered={true}
            />
            <div className="flex justify-center items-center mt-10">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex flex-col items-center justify-center gap-4 min-w-[280px]">
                    <div className="relative w-40 h-40 flex items-center justify-center mb-2">
                         <Image 
                             src="/images/jen-multispeciality-clinic-logo.png" 
                             alt="JEN MULTISPECIALITY CLINIC" 
                             fill
                             className="object-contain"
                         />
                    </div>
                    <div className="text-center">
                        <h3 className="font-bold text-slate-800 text-lg font-heading uppercase tracking-wide">JEN MULTISPECIALITY CLINIC</h3>
                        <p className="text-sm text-slate-500 mt-1">Trusted Partner</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-8">
                  <div className="aspect-[4/5] bg-slate-100 rounded-2xl overflow-hidden relative shadow-lg">
                    <Image src="/images/diagnostic-technology.jpg" alt="Diagnostic equipment at Qualigen Diagnostics" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                  </div>
                  <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden relative shadow-lg">
                    <Image src="/images/microbiology-testing.jpg" alt="Microscope in the microbiology laboratory" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden relative shadow-lg">
                    <Image src="/images/echo-test.jpg" alt="Echocardiography (ECHO) heart scan" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                  </div>
                  <div className="aspect-[4/5] bg-slate-100 rounded-2xl overflow-hidden relative shadow-lg">
                    <Image src="/images/biochemistry-lab-tests.jpg" alt="Automated biochemistry analyser in the laboratory" fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <SectionHeading 
                title="Modern Infrastructure" 
                subtitle="Our Facilities"
                description="We maintain a world-class diagnostic environment with the latest medical equipment to ensure absolute precision."
                centered={false}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                {[
                  { icon: Zap, title: "Latest Imaging", desc: "Digital X-Ray & 4D Ultrasound" },
                  { icon: Microscope, title: "Advanced Lab", desc: "Automated Biochemistry & Pathology" },
                  { icon: Activity, title: "Heart Care", desc: "High-end ECHO & ECG Systems" },
                  { icon: ShieldCheck, title: "Sterile Env", desc: "Strict hygiene & safety protocols" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="bg-teal-50 p-3 rounded-xl text-teal-600 h-fit">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
                      <p className="text-slate-500 text-xs mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations Section */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Commitment to Excellence</h2>
            <p className="text-slate-400">We adhere to the highest standards of quality and precision in diagnostic healthcare.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Accurate Results", 
                desc: "Our advanced technology and automated systems ensure the highest level of precision in every report we generate." 
              },
              { 
                title: "Professional Care", 
                desc: "Our team of experienced doctors and technicians is dedicated to providing compassionate and ethical healthcare services." 
              },
              { 
                title: "Quality Standards", 
                desc: "We follow rigorous internal and external quality control protocols to maintain excellence in all our diagnostic procedures." 
              }
            ].map((acc, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
                <ShieldCheck className="w-12 h-12 text-teal-500 mb-6" />
                <h3 className="text-xl font-bold mb-3">{acc.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{acc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognitions Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <SectionHeading 
            title="Awards & Recognitions" 
            subtitle="Our Achievements"
            description="Our commitment to excellence has been recognized by various healthcare and community organizations."
          />
          
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { img: "/images/awards/qualigen-award-1.jpg", title: "Certificate of Appreciation", year: "2024" },
              { img: "/images/awards/qualigen-award-2.jpg", title: "Excellence in Healthcare", year: "2023" },
              { img: "/images/awards/qualigen-award-3.jpg", title: "Clinical Excellence Award", year: "2023" },
              { img: "/images/awards/qualigen-award-4.jpg", title: "Patient Safety Recognition", year: "2022" },
              { img: "/images/awards/qualigen-award-5.jpg", title: "Quality Service Award", year: "2022" },
              { img: "/images/awards/qualigen-award-6.jpg", title: "Diagnostic Excellence", year: "2021" },
              { img: "/images/awards/qualigen-award-7.jpg", title: "Community Health Award", year: "2021" }
            ].map((award) => (
              <li key={award.img} className="card flex flex-col p-4">
                <a
                  href={award.img}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative mb-4 block aspect-[4/5] overflow-hidden rounded-xl bg-slate-50"
                  aria-label={`View ${award.title} certificate full size (opens in a new tab)`}
                >
                  <Image
                    src={award.img}
                    alt={`${award.title} certificate, ${award.year}`}
                    fill
                    className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </a>
                <p className="text-sm font-semibold text-teal-700">{award.year}</p>
                <h3 className="font-heading text-lg font-bold leading-snug text-slate-900">{award.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-teal-50">
        <div className="container-custom grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="bg-teal-100 w-14 h-14 rounded-xl flex items-center justify-center text-teal-600 mb-6">
                    <Target className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">Our Mission</h3>
                <p className="text-slate-600">
                    To deliver precise, timely, and affordable diagnostic services using state-of-the-art technology, ensuring better health outcomes for our community.
                </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="bg-teal-100 w-14 h-14 rounded-xl flex items-center justify-center text-teal-600 mb-6">
                    <Eye className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">Our Vision</h3>
                <p className="text-slate-600">
                    To be the most trusted and preferred diagnostic center in Tamil Nadu, known for clinical excellence, patient care, and ethical practices.
                </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="bg-teal-100 w-14 h-14 rounded-xl flex items-center justify-center text-teal-600 mb-6">
                    <Heart className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-3">Core Values</h3>
                <ul className="space-y-2 text-slate-600">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-teal-500 rounded-full"/> Accuracy & Precision</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-teal-500 rounded-full"/> Patient-Centric Care</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-teal-500 rounded-full"/> Integrity & Ethics</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-teal-500 rounded-full"/> Continuous Innovation</li>
                </ul>
            </div>
        </div>
      </section>

      <Footer />
      <MobileStickyBar />
    </main>
  );
}
