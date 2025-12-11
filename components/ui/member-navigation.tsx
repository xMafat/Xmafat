'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';

export function MemberNavigation() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-white shadow-md" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/app/home" className="flex items-center px-2 py-2 text-xl font-bold">
              Xmafat
            </Link>
          </div>
          <div className="flex items-center space-x-4 space-x-reverse">
            <Link
              href="/app/home"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/app/home')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              בית
            </Link>
            <Link
              href="/app/events"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/app/events')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              אירועים
            </Link>
            <Link
              href="/app/gallery"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/app/gallery')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              גלריה
            </Link>
            <Link
              href="/app/news"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/app/news')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              חדשות
            </Link>
            <Link
              href="/app/profile"
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                isActive('/app/profile')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              פרופיל
            </Link>
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              התנתק
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

