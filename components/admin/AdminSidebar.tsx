'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Calendar, MessageSquare, FileText, LogOut, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { signOut } from 'next-auth/react';

const MENU_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
  { label: 'Appointments', icon: Calendar, href: '/admin/appointments' },
  { label: 'Enquiries', icon: MessageSquare, href: '/admin/enquiries' },
  { label: 'Blog Posts', icon: FileText, href: '/admin/blog' },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="admin-sidebar"
        aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
        className="fixed right-4 top-4 z-50 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-slate-700 shadow-lg md:hidden"
      >
        {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      {/* Sidebar */}
      <aside id="admin-sidebar" className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out md:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 border-b border-slate-800">
          <p className="text-xl font-bold font-heading text-teal-300">Qualigen Admin</p>
          <Link href="/" target="_blank" className="mt-1 inline-block text-sm text-slate-400 hover:text-white hover:underline">View website ↗</Link>
        </div>

        <nav aria-label="Admin" className="p-4 space-y-2">
          {MENU_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              onClick={() => setIsOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-colors",
                (item.href === '/admin' ? pathname === item.href : pathname.startsWith(item.href))
                  ? "bg-teal-600 text-white" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <item.icon aria-hidden="true" className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}

          <button
            type="button"
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-300 hover:bg-slate-800 hover:text-red-200 transition-colors mt-8"
          >
            <LogOut aria-hidden="true" className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
          </button>
        </nav>
      </aside>

      {/* Overlay */}
      {isOpen && (
        <div 
          aria-hidden="true"
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
