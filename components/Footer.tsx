import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/data';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';
import Image from 'next/image';
import { telHref } from '@/lib/utils';

const QUICK_LINKS = [
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Our Services' },
  { href: '/book-appointment', label: 'Book Appointment' },
  { href: '/download-reports', label: 'Get Your Reports' },
  { href: '/blog', label: 'Health Blog' },
  { href: '/contact', label: 'Contact Us' },
];

const SERVICE_LINKS = [
  { href: '/services/ultrasound-scan', label: 'Ultrasound Scan' },
  { href: '/services/digital-xray', label: 'Digital X-Ray' },
  { href: '/services/echo', label: 'ECHO Test' },
  { href: '/services/ecg-test', label: 'ECG Test' },
  { href: '/services/diabetology-consultation', label: 'Diabetology' },
  { href: '/services/biochemistry-lab-tests', label: 'Clinical Lab' },
];

const SOCIAL = [
  { href: SITE_CONFIG.social.facebook, label: 'Facebook', icon: Facebook },
  { href: SITE_CONFIG.social.instagram, label: 'Instagram', icon: Instagram },
  { href: SITE_CONFIG.social.twitter, label: 'X (Twitter)', icon: Twitter },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 pb-28 pt-14 text-navy-100 md:pb-12">
      <div className="container-custom grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] lg:gap-12">
        {/* Brand */}
        <div className="space-y-5">
          <div className="inline-block rounded-xl bg-white px-4 py-3">
            <Image
              src="/logo-header.png"
              alt={SITE_CONFIG.name}
              width={876}
              height={116}
              className="h-8 w-auto object-contain"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-navy-200">{SITE_CONFIG.description}</p>
          <ul className="flex gap-2" aria-label="Social media">
            {SOCIAL.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${SITE_CONFIG.name} on ${label} (opens in a new tab)`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-teal-600"
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <nav aria-labelledby="footer-quick-links">
          <h2 id="footer-quick-links" className="mb-4 font-heading text-base font-semibold text-white">Quick Links</h2>
          <ul className="space-y-1 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 transition-colors hover:text-white hover:underline underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services */}
        <nav aria-labelledby="footer-services">
          <h2 id="footer-services" className="mb-4 font-heading text-base font-semibold text-white">Services</h2>
          <ul className="space-y-1 text-sm">
            {SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 transition-colors hover:text-white hover:underline underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h2 className="mb-4 font-heading text-base font-semibold text-white">Visit or Call Us</h2>
          <address className="space-y-4 text-sm not-italic">
            <p className="flex gap-3">
              <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-teal-300" />
              <span>{SITE_CONFIG.address}</span>
            </p>
            <p className="flex gap-3">
              <Phone aria-hidden="true" className="h-5 w-5 shrink-0 text-teal-300" />
              <span className="flex flex-col gap-1">
                <a href={telHref(SITE_CONFIG.phone)} className="hover:text-white hover:underline underline-offset-4">{SITE_CONFIG.phone}</a>
                {SITE_CONFIG.phone2 && (
                  <a href={telHref(SITE_CONFIG.phone2)} className="hover:text-white hover:underline underline-offset-4">{SITE_CONFIG.phone2}</a>
                )}
              </span>
            </p>
            <p className="flex gap-3">
              <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-teal-300" />
              <a href={`mailto:${SITE_CONFIG.email}`} className="break-all hover:text-white hover:underline underline-offset-4">{SITE_CONFIG.email}</a>
            </p>
            <p className="flex gap-3">
              <Clock aria-hidden="true" className="h-5 w-5 shrink-0 text-teal-300" />
              <span>{SITE_CONFIG.workingHours}</span>
            </p>
          </address>
        </div>
      </div>

      <div className="container-custom mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm text-navy-200 md:flex-row">
        <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/privacy-policy" className="hover:text-white hover:underline underline-offset-4">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white hover:underline underline-offset-4">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
