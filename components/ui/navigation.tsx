'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useState } from 'react';

export function Navigation() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  const navLinks = [
    { href: '/', label: 'בית' },
    { href: '/membership', label: 'הצטרפות' },
    { href: '/support', label: 'תמיכה ושיתופי פעולה' },
    { href: '/contact', label: 'צור קשר' },
  ];

  return (
    <nav
      className="sticky top-0 z-50 bg-deep-navy/80 backdrop-blur-glass border-b border-silver-gray/10 shadow-glass"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo - Left side (right in RTL) */}
          <div className="flex items-center">
            <Link
              href="/"
              className="flex items-center px-2 py-2 text-xl font-display font-bold text-white hover:text-electric-blue transition-colors duration-300"
            >
              XMAFAT - DDR&D (MAFAT) Alumni Organization
            </Link>
          </div>

          {/* Mobile logo */}
          <div className="md:hidden flex items-center">
            <Link href="/" className="flex items-center shrink-0" aria-label="XMAFAT - דף הבית">
              <Image
                src="/Logo-color-dark.png"
                alt="XMAFAT"
                width={32}
                height={32}
                className="h-8 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation - Right side (left in RTL) */}
          <div className="hidden md:flex items-center space-x-3 space-x-reverse">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 border ${
                  isActive(link.href)
                    ? 'bg-electric-blue/20 text-white border-electric-blue/40 shadow-glow'
                    : 'text-silver-gray border-transparent hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/30'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {session ? (
              <Link
                href={session.user.role === 'ADMIN' ? '/admin/dashboard' : '/app/home'}
                className="px-4 py-2 rounded-button text-sm font-semibold bg-electric-blue text-white hover:bg-electric-blue/90 hover:shadow-glow hover:scale-105 transition-transform duration-300"
              >
                אזור אישי
              </Link>
            ) : null}
            <Link href="/" className="flex items-center shrink-0" aria-label="XMAFAT - דף הבית">
              <Image
                src="/Logo-color-dark.png"
                alt="XMAFAT"
                width={40}
                height={40}
                className="h-10 w-auto"
              />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-3 rounded-button text-white hover:bg-electric-blue/10 transition-colors duration-300 touch-manipulation"
            aria-label="תפריט"
            aria-expanded={isMobileMenuOpen}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-silver-gray/10 py-4 animate-fade-in">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-button text-base font-medium transition-all duration-300 border ${
                    isActive(link.href)
                      ? 'bg-electric-blue/20 text-white border-electric-blue/40 shadow-glow'
                      : 'text-silver-gray border-transparent hover:bg-electric-blue/10 hover:text-white hover:border-electric-blue/30'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {session ? (
                <Link
                  href={session.user.role === 'ADMIN' ? '/admin/dashboard' : '/app/home'}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-button text-base font-semibold bg-electric-blue text-white hover:bg-electric-blue/90 hover:shadow-glow transition-all duration-300"
                >
                  אזור אישי
                </Link>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}