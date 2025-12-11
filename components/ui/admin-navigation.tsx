'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';

export function AdminNavigation() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname.startsWith(path);

  return (
    <nav className="bg-gray-800 text-white shadow-md" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/admin/dashboard" className="flex items-center px-2 py-2 text-xl font-bold">
              Admin - Xmafat
            </Link>
          </div>
          <div className="flex items-center space-x-4 space-x-reverse">
            <Link
              href="/admin/dashboard"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/admin/dashboard')
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              דשבורד
            </Link>
            <Link
              href="/admin/members"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/admin/members')
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              חברים
            </Link>
            <Link
              href="/admin/events"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/admin/events')
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              אירועים
            </Link>
            <Link
              href="/admin/news"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/admin/news')
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              חדשות
            </Link>
            <Link
              href="/admin/gallery"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/admin/gallery')
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              גלריה
            </Link>
            <Link
              href="/admin/support"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/admin/support')
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              תמיכה
            </Link>
            <Link
              href="/admin/settings"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/admin/settings')
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              הגדרות
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
            >
              התנתק
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

