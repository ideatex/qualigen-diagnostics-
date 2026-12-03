import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Phone, ShieldCheck, Clock, Award, Users, CalendarCheck, FileDown, Home as HomeIcon } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/data';
import { telHref } from '@/lib/utils';

const QUICK_ACTIONS = [
  { href: '/book-appointment', icon: CalendarCheck, title: 'Book a test or scan', desc: 'Pick a date and time slot' },
  { href: '/download-reports', icon: FileDown, title: 'Get your reports', desc: 'Sent by WhatsApp or email' },
  { href: '/services#home-collection', icon: HomeIcon, title: 'Home sample collection', desc: 'Within 10 km of Thoraipakkam' },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white pt-28 lg:pt-36">
      {/* Background colour field */}
      <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-0 hidden w-[44%] rounded-bl-[120px] bg-teal-50 lg:block" />

      <div className="container-custom relative grid grid-cols-1 items-center gap-12 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24">
        {/* Content */}
        <div className="space-y-7">
          <p className="inline-flex items-center gap-2 rounded-full bg-navy-50 px-4 py-1.5 text-sm font-semibold text-navy-700">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-magenta-500" />
            On OMR, Chennai · Open Mon–Sat, 7 AM–9 PM
          </p>

          <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Advanced Diagnostic <span className="text-teal-700">&amp; Imaging Center</span>
            <span className="mt-3 block text-2xl font-semibold tracking-normal text-slate-600 sm:text-3xl lg:text-[2.1rem]">in Thoraipakkam, Chennai</span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-slate-600 md:text-xl">
            Ultrasound, Doppler, digital X-ray, ECHO, ECG and a full clinical laboratory under one roof, with reports delivered to your WhatsApp or email.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/book-appointment" className="btn btn-primary px-8 py-4">
              Book Appointment <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
            <a href={telHref(SITE_CONFIG.phone)} className="btn btn-secondary px-8 py-4">
              <Phone aria-hidden="true" className="h-5 w-5 text-teal-600" />
              Call {SITE_CONFIG.phone}
            </a>
          </div>

          <ul className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-7 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, label: 'Quality-assured lab' },
              { icon: Clock, label: 'Same-day reports*' },
              { icon: Award, label: '15+ years of care' },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold leading-tight text-slate-700">{label}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500">*For most routine blood tests, X-ray and ECG. Cultures and specialised tests take longer.</p>
        </div>

        {/* Visual */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-200 shadow-xl ring-1 ring-slate-900/5 lg:aspect-[5/6]">
            <Image
              src="/images/pathology-lab.jpg"
              alt="Laboratory technician processing patient samples at an automated analyser"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>

          {/* Floating stat card */}
          <div className="absolute -bottom-6 left-4 flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 pr-6 shadow-lg sm:left-6 lg:-left-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-600 text-white">
              <Users aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <p className="font-heading text-2xl font-bold leading-none text-slate-900">10,000+</p>
              <p className="mt-1 text-sm text-slate-600">patients served</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="relative border-t border-slate-200 bg-slate-50">
        <ul className="container-custom grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {QUICK_ACTIONS.map(({ href, icon: Icon, title, desc }) => (
            <li key={href}>
              <Link href={href} className="group flex items-center gap-4 py-5 sm:px-6 sm:first:pl-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-teal-700 ring-1 ring-slate-200 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold text-slate-900 group-hover:text-teal-700">{title}</span>
                  <span className="block text-sm text-slate-600">{desc}</span>
                </span>
                <ArrowRight aria-hidden="true" className="ml-auto h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-teal-700" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
