const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

interface Grecaptcha {
  ready: (cb: () => void) => void;
  execute: (siteKey: string, opts: { action: string }) => Promise<string>;
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

let scriptPromise: Promise<void> | null = null;

function loadScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('reCAPTCHA can only load in the browser'));
  }
  if (!SITE_KEY) {
    return Promise.reject(new Error('NEXT_PUBLIC_RECAPTCHA_SITE_KEY is not set'));
  }
  if (window.grecaptcha) {
    return Promise.resolve();
  }
  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error('Failed to load reCAPTCHA script'));
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

/**
 * Executes reCAPTCHA v3 for a given action and returns a token.
 * Returns null when the site key is not configured (graceful degradation),
 * so the form still submits and the server decides whether to enforce.
 */
export async function executeRecaptcha(action: string): Promise<string | null> {
  if (!SITE_KEY) {
    return null;
  }

  await loadScript();
  const grecaptcha = window.grecaptcha;
  if (!grecaptcha) {
    throw new Error('reCAPTCHA failed to initialize');
  }

  await new Promise<void>((resolve) => grecaptcha.ready(() => resolve()));
  return grecaptcha.execute(SITE_KEY, { action });
}

export const isRecaptchaConfigured = Boolean(SITE_KEY);
