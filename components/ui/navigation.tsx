'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';

export function Navigation() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  return (
    <nav
      className="sticky top-0 z-50 bg-deep-navy/80 backdrop-blur-glass border-b border-silver-gray/10 shadow-glass"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-3 space-x-reverse">
            <Link
              href="/"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 border ${
                isActive('/')
                  ? 'bg-electric-blue/20 text-white border-electric-blue/40 shadow-glow'
                  : 'text-silver-gray border-transparent hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/30'
              }`}
            >
              בית
            </Link>
            <Link
              href="/membership"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 border ${
                isActive('/membership')
                  ? 'bg-electric-blue/20 text-white border-electric-blue/40 shadow-glow'
                  : 'text-silver-gray border-transparent hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/30'
              }`}
            >
              הצטרפות
            </Link>
            <Link
              href="/support"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 border ${
                isActive('/support')
                  ? 'bg-electric-blue/20 text-white border-electric-blue/40 shadow-glow'
                  : 'text-silver-gray border-transparent hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/30'
              }`}
            >
              תמיכה
            </Link>
            <Link
              href="/contact"
              className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 border ${
                isActive('/contact')
                  ? 'bg-electric-blue/20 text-white border-electric-blue/40 shadow-glow'
                  : 'text-silver-gray border-transparent hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/30'
              }`}
            >
              צור קשר
            </Link>
            {session ? (
              <Link
                href={session.user.role === 'ADMIN' ? '/admin/dashboard' : '/app/home'}
                className="px-4 py-2 rounded-button text-sm font-semibold bg-electric-blue text-white hover:bg-electric-blue/90 hover:shadow-glow hover:scale-105 transition-transform duration-300"
              >
                אזור אישי
//              </Link>
// Take back when button is added
//            ) : (
//             <Link
//                href="/login"
//                className={`px-4 py-2 rounded-button text-sm font-semibold transition-all duration-300 ${
//                  isActive('/login')
//                    ? 'bg-electric-blue/90 text-white shadow-glow'
//                    : 'bg-electric-blue text-white hover:bg-electric-blue/90 hover:shadow-glow hover:scale-105'
//                }`}
//              >
//</div>                התחברות
//              </Link>
//            )}
            ) : null}
          </div>
          <div className="flex items-center">
            <Link
              href="/"
              className="flex items-center px-2 py-2 text-xl font-display font-bold text-white hover:text-electric-blue transition-colors duration-300"
            >
              Xmafat Foundation
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}