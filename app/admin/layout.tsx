import type { Metadata } from 'next';
import { Providers } from '../providers';

// The admin area (including the login page) must never appear in search results.
export const metadata: Metadata = {
  title: { absolute: 'Admin | Qualigen Diagnostics' },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  // next-auth's session context is only needed in the admin area, so public pages
  // don't load it or call /api/auth/session on every visit.
  return <Providers>{children}</Providers>;
}
