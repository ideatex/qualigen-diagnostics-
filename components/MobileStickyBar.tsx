'use client';

import { Phone, MessageCircle, Calendar } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/data';
import Link from 'next/link';
import { telHref, whatsappHref } from '@/lib/utils';

export function MobileStickyBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-slate-200 bg-white/95 px-3 pt-2 shadow-[0_-4px_12px_-4px_rgba(15,23,42,0.12)] backdrop-blur md:hidden"
    >
      <a
        href={telHref(SITE_CONFIG.phone)}
        className="flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-slate-700 active:bg-slate-100"
      >
        <Phone aria-hidden="true" className="h-5 w-5 text-teal-700" />
        <span className="text-xs font-semibold">Call</span>
      </a>

      <a
        href={whatsappHref(SITE_CONFIG.whatsapp, `Hello ${SITE_CONFIG.name}, I would like to enquire about your services.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl text-slate-700 active:bg-slate-100"
      >
        <MessageCircle aria-hidden="true" className="h-5 w-5 text-[#128C7E]" />
        <span className="text-xs font-semibold">WhatsApp</span>
      </a>

      <Link href="/book-appointment" className="btn btn-primary min-h-12 flex-[1.6] px-4 text-sm">
        <Calendar aria-hidden="true" className="h-4 w-4" />
        Book Now
      </Link>
    </nav>
  );
}
