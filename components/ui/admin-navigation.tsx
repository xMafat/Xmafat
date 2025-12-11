'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';

export function AdminNavigation() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname.startsWith(path);

  return (
    <nav className="sticky top-0 z-50 bg-deep-navy/80 backdrop-blur-glass border-b border-silver-gray/10 text-white shadow-glass" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/admin/dashboard" className="flex items-center px-2 py-2 text-xl font-display font-bold">
              Admin - Xmafat
            </Link>
          </div>
          <div className="flex items-center space-x-4 space-x-reverse">
            <Link
              href="/admin/dashboard"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 ${
                isActive('/admin/dashboard')
                  ? 'bg-electric-blue/20 text-white border border-electric-blue/30'
                  : 'text-silver-gray hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/20 border border-transparent'
              }`}
            >
              דשבורד
            </Link>
            <Link
              href="/admin/members"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 ${
                isActive('/admin/members')
                  ? 'bg-electric-blue/20 text-white border border-electric-blue/30'
                  : 'text-silver-gray hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/20 border border-transparent'
              }`}
            >
              חברים
            </Link>
            <Link
              href="/admin/events"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 ${
                isActive('/admin/events')
                  ? 'bg-electric-blue/20 text-white border border-electric-blue/30'
                  : 'text-silver-gray hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/20 border border-transparent'
              }`}
            >
              אירועים
            </Link>
            <Link
              href="/admin/news"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 ${
                isActive('/admin/news')
                  ? 'bg-electric-blue/20 text-white border border-electric-blue/30'
                  : 'text-silver-gray hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/20 border border-transparent'
              }`}
            >
              חדשות
            </Link>
            <Link
              href="/admin/gallery"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 ${
                isActive('/admin/gallery')
                  ? 'bg-electric-blue/20 text-white border border-electric-blue/30'
                  : 'text-silver-gray hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/20 border border-transparent'
              }`}
            >
              גלריה
            </Link>
            <Link
              href="/admin/emails"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 ${
                isActive('/admin/emails')
                  ? 'bg-electric-blue/20 text-white border border-electric-blue/30'
                  : 'text-silver-gray hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/20 border border-transparent'
              }`}
            >
              אימיילים
            </Link>
            <Link
              href="/admin/support"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 ${
                isActive('/admin/support')
                  ? 'bg-electric-blue/20 text-white border border-electric-blue/30'
                  : 'text-silver-gray hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/20 border border-transparent'
              }`}
            >
              תמיכה
            </Link>
            <Link
              href="/admin/settings"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 ${
                isActive('/admin/settings')
                  ? 'bg-electric-blue/20 text-white border border-electric-blue/30'
                  : 'text-silver-gray hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/20 border border-transparent'
              }`}
            >
              הגדרות
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="px-3 py-2 rounded-button text-sm font-medium text-silver-gray hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/20 border border-transparent transition-all duration-300"
            >
              התנתק
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

