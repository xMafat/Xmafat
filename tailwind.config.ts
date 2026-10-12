import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'deep-navy': '#0A0F1F',
        'slate-black': '#111827',
        'silver-gray': '#D1D5DB',
        'electric-blue': '#3B82F6',
        'gold-accent': '#EAB308',
        'app-bg': 'var(--app-bg)',
        'app-fg': 'var(--app-fg)',
        'app-muted': 'var(--app-muted)',
        'app-nav': 'var(--app-nav-bg)',
        'app-modal': 'var(--app-modal-bg)',
        'app-hero': 'var(--app-hero-bg)',
        'app-hero-via': 'var(--app-hero-via)',
        'app-card': 'var(--app-card-bg)',
        'app-border': 'var(--app-border)',
        'app-option': 'var(--app-option-bg)',
        'app-overlay': 'var(--app-overlay-bg)',
        'app-field': 'var(--app-field-bg)',
        'app-field-border': 'var(--app-field-border)',
        'app-glass': 'var(--app-glass-bg)',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-body)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Hebrew reads best without the tight negative tracking used for Latin display type.
        'h1': ['60px', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'h1-mobile': ['38px', { lineHeight: '1.2', letterSpacing: '-0.005em' }],
        'h2': ['44px', { lineHeight: '1.25', letterSpacing: '-0.005em' }],
        'h2-mobile': ['30px', { lineHeight: '1.3', letterSpacing: '0' }],
        'h3': ['30px', { lineHeight: '1.35' }],
        'h3-mobile': ['24px', { lineHeight: '1.4' }],
        'body': ['18px', { lineHeight: '1.75' }],
        'body-mobile': ['16px', { lineHeight: '1.7' }],
        'small': ['14px', { lineHeight: '1.6' }],
        'eyebrow': ['13px', { lineHeight: '1.4', letterSpacing: '0.14em' }],
      },
      spacing: {
        'section': '88px',
        'section-mobile': '52px',
      },
      borderRadius: {
        'button': '8px',
      },
      backdropBlur: {
        'glass': '10px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        'glass-inner': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.1)',
        'glow': '0 0 20px rgba(59, 130, 246, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale-hover': 'scaleHover 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleHover: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.02)' },
        },
      },
    },
  },
  plugins: [],
  // RTL support
  corePlugins: {
    preflight: true,
  },
};

export default config;

