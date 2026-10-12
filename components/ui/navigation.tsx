'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useState } from 'react';
import { ThemeToggle } from '@/components/ui/theme-toggle';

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
    { href: '/about', label: 'עלינו' },
    { href: '/heritage', label: 'למען המורשת' },
    { href: '/membership', label: 'הצטרפות' },
    { href: '/support', label: 'תמיכה ושיתופי פעולה' },
    { href: '/contact', label: 'צור קשר' },
  ];

  return (
    <nav
      className="sticky top-0 z-50 bg-app-nav backdrop-blur-glass border-b border-app-border shadow-glass"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center gap-2">
          {/* Brand (RTL start / right): logo + wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2 min-w-0 text-app-fg hover:text-electric-blue transition-colors duration-300"
            aria-label="XMAFAT - דף הבית"
          >
            <Image
              src="/Logo-color-dark.png"
              alt="XMAFAT"
              width={40}
              height={40}
              priority
              className="h-8 w-8 md:h-9 md:w-9 shrink-0"
            />
            <span className="font-display font-bold truncate">
              <span className="text-lg md:text-xl">XMAFAT</span>
              <span className="hidden lg:inline text-sm font-medium text-app-muted">
                {' '}· DDR&amp;D (MAFAT) Alumni
              </span>
            </span>
          </Link>

          {/* Desktop Navigation (RTL end / left) */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-button text-sm font-medium transition-all duration-300 border ${
                  isActive(link.href)
                    ? 'bg-electric-blue/20 text-electric-blue border-electric-blue/40 shadow-glow'
                    : 'text-app-muted border-transparent hover:bg-electric-blue/10 hover:text-electric-blue hover:border-electric-blue/30'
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
            <ThemeToggle />
          </div>

          {/* Mobile controls: theme + hamburger */}
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-3 rounded-button text-app-fg hover:bg-electric-blue/10 transition-colors duration-300 touch-manipulation"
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
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-app-border py-4 animate-fade-in">
            <div className="flex flex-col space-y-2 px-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-button text-base font-medium transition-all duration-300 border ${
                    isActive(link.href)
                      ? 'bg-electric-blue/20 text-electric-blue border-electric-blue/40 shadow-glow'
                      : 'text-app-muted border-transparent hover:bg-electric-blue/10 hover:text-electric-blue hover:border-electric-blue/30'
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