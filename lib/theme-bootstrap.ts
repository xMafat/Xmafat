/**
 * Theme bootstrap for Server Components (no 'use client').
 * Must stay free of client-only APIs so root layout can inline the script.
 */
export const THEME_STORAGE_KEY = 'xmafat-theme' as const;

export function themeBootstrapInlineScript(): string {
  const k = THEME_STORAGE_KEY;
  return `(function(){try{var k='${k}';var t=localStorage.getItem(k);var d=document.documentElement;var m=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark')d.classList.add('dark');else if(t==='light')d.classList.remove('dark');else if(m)d.classList.add('dark');else d.classList.remove('dark');}catch(e){}})();`;
}
