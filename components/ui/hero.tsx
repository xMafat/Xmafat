import Link from 'next/link';
import type { ReactNode } from 'react';

interface HeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: ReactNode;
  subtitle2?: ReactNode;
  affiliation?: { label: string; href: string; hint?: string };
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  children?: ReactNode;
}

export function Hero({
  eyebrow,
  title,
  subtitle,
  subtitle2,
  affiliation,
  primaryCta,
  secondaryCta,
  children,
}: HeroProps) {
  return (
    <section
      className="relative overflow-hidden bg-app-hero text-app-fg py-24 md:py-36"
      dir="rtl"
    >
      {/* Base wash */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-app-hero via-app-hero-via to-app-hero"
        aria-hidden
      />
      {/* Technical grid */}
      <div className="absolute inset-0 bg-grid opacity-[0.5]" aria-hidden />
      {/* Soft directional glow – restrained, single source */}
      <div
        className="absolute -top-32 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-electric-blue/10 blur-[120px]"
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 text-center sm:px-6 lg:px-8 animate-fade-in">
        {eyebrow && (
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-app-border bg-app-glass px-4 py-1.5 text-electric-blue">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-blue" aria-hidden />
            {eyebrow}
          </span>
        )}

        <h1 className="text-h1-mobile md:text-h1 font-display font-extrabold leading-[1.1] text-balance">
          {title}
        </h1>

        {subtitle && (
          <p className="max-w-3xl text-lg md:text-xl font-medium text-app-fg/90 leading-relaxed">
            {subtitle}
          </p>
        )}
        {subtitle2 && (
          <p className="max-w-3xl text-body-mobile md:text-body text-app-muted leading-relaxed">
            {subtitle2}
          </p>
        )}

        {affiliation && (
          <p className="text-body-mobile md:text-body text-app-fg max-w-3xl">
            {affiliation.hint ? <span className="text-app-muted">{affiliation.hint} </span> : null}
            <a
              href={affiliation.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-electric-blue underline-offset-4 hover:underline"
            >
              {affiliation.label}
              <span aria-hidden className="text-sm">
                ↗
              </span>
            </a>
          </p>
        )}

        {(primaryCta || secondaryCta) && (
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="rounded-button bg-electric-blue px-7 py-3.5 font-semibold text-white shadow-glow transition-all duration-300 hover:bg-electric-blue/90 hover:scale-[1.03]"
              >
                {primaryCta.label}
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="rounded-button border border-app-border bg-app-glass px-7 py-3.5 font-semibold text-app-fg backdrop-blur-glass transition-all duration-300 hover:border-electric-blue/40 hover:text-electric-blue"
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
