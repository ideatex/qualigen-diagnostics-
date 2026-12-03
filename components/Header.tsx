'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/data';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/download-reports', label: 'Reports' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const pathname = usePathname();
  // The menu closes itself on navigation: it is only "open" for the path it was opened on.
  const isMobileMenuOpen = openPath === pathname;
  const closeMenu = () => setOpenPath(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock page scroll and allow Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-teal-800 focus:shadow-lg"
      >
        Skip to main content
      </a>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300',
          isScrolled || isMobileMenuOpen
            ? 'border-slate-200 bg-white shadow-sm'
            : 'border-transparent bg-white/95 backdrop-blur-md'
        )}
      >
        <div className="container-custom flex h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center" aria-label={`${SITE_CONFIG.name} – home`}>
            <Image
              src="/logo-header.png"
              alt={SITE_CONFIG.name}
              width={876}
              height={116}
              className="h-9 w-auto object-contain sm:h-10 lg:h-8 xl:h-10"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors',
                        active ? 'bg-teal-50 text-teal-800' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
              className="hidden items-center gap-2 text-sm font-semibold text-slate-700 hover:text-teal-700 xl:flex"
            >
              <Phone aria-hidden="true" className="h-4 w-4 text-teal-600" />
              <span>{SITE_CONFIG.phone}</span>
            </a>
            <Link href="/book-appointment" className="btn btn-primary btn-sm">
              <Calendar aria-hidden="true" className="h-4 w-4" />
              Book Appointment
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 lg:hidden"
            onClick={() => setOpenPath(isMobileMenuOpen ? null : pathname)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto border-t border-slate-100 bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="container-custom flex flex-col py-4">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'border-b border-slate-100 py-4 text-lg font-medium',
                      active ? 'text-teal-700' : 'text-slate-800'
                    )}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link href="/book-appointment" className="btn btn-primary mt-6 w-full py-4 text-lg" onClick={closeMenu}>
                <Calendar aria-hidden="true" className="h-5 w-5" />
                Book Appointment
              </Link>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
                className="btn btn-secondary mt-3 w-full py-4 text-lg"
              >
                <Phone aria-hidden="true" className="h-5 w-5" />
                Call {SITE_CONFIG.phone}
              </a>
              <p className="mt-6 text-center text-sm text-slate-500">{SITE_CONFIG.workingHours}</p>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
