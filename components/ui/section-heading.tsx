import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'start';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  return (
    <div
      className={`flex flex-col gap-3 ${
        isCenter ? 'items-center text-center' : 'items-start text-right'
      }`}
    >
      {eyebrow && <span className="eyebrow text-electric-blue">{eyebrow}</span>}
      <h2 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">{title}</h2>
      {subtitle && (
        <p
          className={`text-body-mobile md:text-body text-app-muted leading-relaxed ${
            isCenter ? 'max-w-3xl' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
