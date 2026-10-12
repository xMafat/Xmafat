import Link from 'next/link';
import type { ReactNode } from 'react';

interface HeroProps {
  title: string;
  subtitle?: ReactNode;
  subtitle2?: ReactNode;
  affiliation?: { label: string; href: string; hint?: string };
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  children?: ReactNode;
}

export function Hero({
  title,
  subtitle,
  subtitle2,
  affiliation,
  primaryCta,
  secondaryCta,
  children,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-app-hero text-app-fg py-20 md:py-28" dir="rtl">
      <div
        className="absolute inset-0 bg-gradient-to-r from-app-hero via-app-hero-via to-app-hero opacity-70"
        aria-hidden
      />
      <div className="absolute -top-20 -right-16 w-96 h-96 bg-electric-blue/10 blur-3xl rounded-full" aria-hidden />
      <div className="absolute -bottom-24 -left-24 w-[30rem] h-[30rem] bg-electric-blue/10 blur-3xl rounded-full" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6 text-center animate-fade-in">
        <h1 className="text-h1-mobile md:text-h1 font-display font-bold leading-tight">{title}</h1>
        {subtitle && <p className="text-body-mobile md:text-body text-app-muted max-w-3xl mx-auto">{subtitle}</p>}
        {subtitle2 && <p className="text-body-mobile md:text-body text-app-muted max-w-4xl mx-auto">{subtitle2}</p>}

        {affiliation && (
          <p className="text-body-mobile md:text-body text-app-fg max-w-3xl mx-auto">
            {affiliation.hint ? <span className="text-app-muted">{affiliation.hint} </span> : null}
            <a
              href={affiliation.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-electric-blue hover:underline underline-offset-4"
            >
              {affiliation.label}
              <span aria-hidden className="text-sm">
                ↗
              </span>
            </a>
          </p>
        )}

        {(primaryCta || secondaryCta) && (
          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="px-6 py-3 rounded-button bg-electric-blue text-white font-semibold hover:bg-electric-blue/90 hover:shadow-glow hover:scale-105 transition-all duration-300"
              >
                {primaryCta.label}
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="px-6 py-3 rounded-button border-2 border-electric-blue text-electric-blue font-semibold hover:bg-electric-blue/10 hover:scale-105 transition-all duration-300"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
