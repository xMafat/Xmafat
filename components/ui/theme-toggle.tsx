'use client';

import { useTheme, type ThemePreference } from '@/components/theme-provider';

function SunIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
      />
    </svg>
  );
}

function SystemIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}

const THEME_CYCLE: ThemePreference[] = ['light', 'dark', 'system'];

const themeMeta: Record<
  ThemePreference,
  { label: string; title: string; nextHint: string; Icon: typeof SunIcon }
> = {
  light: {
    label: 'מצב בהיר',
    title: 'מצב בהיר — לחץ להחלפה',
    nextHint: 'הבא: מצב כהה',
    Icon: SunIcon,
  },
  dark: {
    label: 'מצב כהה',
    title: 'מצב כהה — לחץ להחלפה',
    nextHint: 'הבא: לפי המערכת',
    Icon: MoonIcon,
  },
  system: {
    label: 'לפי המערכת',
    title: 'לפי הגדרות המערכת — לחץ להחלפה',
    nextHint: 'הבא: מצב בהיר',
    Icon: SystemIcon,
  },
};

function nextTheme(current: ThemePreference): ThemePreference {
  const i = THEME_CYCLE.indexOf(current);
  return THEME_CYCLE[(i + 1) % THEME_CYCLE.length];
}

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const meta = themeMeta[theme];
  const Icon = meta.Icon;

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme(theme))}
      className={`inline-flex items-center justify-center rounded-button border border-app-border bg-app-glass p-2 text-electric-blue shadow-sm transition-colors touch-manipulation hover:bg-electric-blue/10 ${className}`}
      aria-label={`${meta.label}. ${meta.nextHint}`}
      title={`${meta.title} (${meta.nextHint})`}
    >
      <Icon className="w-5 h-5" />
    </button>
  );
}
