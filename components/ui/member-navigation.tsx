'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';

export function MemberNavigation() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav
      className="sticky top-0 z-40 bg-deep-navy/80 backdrop-blur-glass border-b border-white/10 shadow-glass"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex">
            <Link
              href="/app/home"
              className="flex items-center px-2 py-2 text-xl font-display font-bold text-white hover:text-electric-blue transition-colors duration-300"
            >
              Xmafat
            </Link>
          </div>
          <div className="flex items-center space-x-3 space-x-reverse">
            {[
              { href: '/app/home', label: 'בית' },
              { href: '/app/events', label: 'אירועים' },
              { href: '/app/gallery', label: 'גלריה' },
              { href: '/app/news', label: 'חדשות' },
              { href: '/app/profile', label: 'פרופיל' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 border ${
                  isActive(item.href)
                    ? 'bg-electric-blue/20 text-white border-electric-blue/40 shadow-glow'
                    : 'text-silver-gray border-transparent hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/30'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="px-3 py-2 rounded-button text-sm font-medium text-silver-gray border border-transparent hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/30 transition-all duration-300"
            >
              התנתק
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

