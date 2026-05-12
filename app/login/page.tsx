'use client';

import { useState, useEffect } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [useMagicLink, setUseMagicLink] = useState(false);
  const router = useRouter();
  const { data: session, status } = useSession();

  // Redirect if already logged in
  useEffect(() => {
    if (status === 'authenticated' && session?.user) {
      if (session.user.role === 'ADMIN') {
        router.push('/admin/dashboard');
      } else {
        router.push('/app/home');
      }
    }
  }, [session, status, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (useMagicLink) {
        // Magic link login
        const result = await signIn('email', {
          email,
          redirect: false,
        });

        if (result?.error) {
          setError('שגיאה בשליחת קישור התחברות');
        } else {
          setError('');
          alert('קישור התחברות נשלח למייל שלך');
        }
      } else {
        // Credentials login
        const result = await signIn('credentials', {
          email,
          password,
          redirect: false,
          callbackUrl: '/admin/dashboard', // Default to admin dashboard
        });

        if (result?.error) {
          console.error('Login error:', result.error);
          setError(`שגיאה בהתחברות: ${result.error}`);
        } else if (result?.ok) {
          // Force full page reload to establish session properly
          window.location.href = '/admin/dashboard';
        } else {
          setError('שגיאה לא צפויה בהתחברות');
        }
      }
    } catch (err) {
      setError('שגיאה בהתחברות');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-app-bg py-section px-4" dir="rtl">
      <Card className="max-w-md w-full bg-app-glass border-app-border p-8 space-y-6 animate-fade-in">
        <div className="text-center space-y-2">
          <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">התחברות</h1>
          <p className="text-body-mobile text-app-muted">היכנס לאזור האישי שלך</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-semibold text-app-fg flex items-center gap-1">
              כתובת אימייל
            </label>
            <div className="relative">
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                dir="ltr"
                className="w-full h-14 px-4 pl-12 rounded-xl border border-app-field-border bg-app-glass text-app-fg placeholder:text-app-muted/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all"
                placeholder="your@email.com"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-app-muted pointer-events-none">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
            </div>
          </div>

          {!useMagicLink && (
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-semibold text-app-fg flex items-center gap-1">
                סיסמה
              </label>
              <div className="relative">
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  dir="rtl"
                  className="w-full h-14 px-4 pr-12 rounded-xl border border-app-field-border bg-app-glass text-app-fg placeholder:text-app-muted/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all"
                  placeholder="הכנס סיסמה"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-app-muted pointer-events-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
              </div>
              <Link href="/forgot-password" className="text-sm text-electric-blue hover:underline mt-1 block">
                שכחת סיסמה?
              </Link>
            </div>
          )}

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="magicLink"
              checked={useMagicLink}
              onChange={(e) => setUseMagicLink(e.target.checked)}
              className="h-5 w-5 text-electric-blue focus:ring-electric-blue/50 border-app-field-border rounded bg-app-glass checked:bg-electric-blue checked:border-electric-blue cursor-pointer"
            />
            <label htmlFor="magicLink" className="text-sm text-app-fg cursor-pointer">
              התחברות באמצעות קישור במייל
            </label>
          </div>

          {error && (
            <div className="bg-red-500/20 border-r-4 border-red-500 p-4 rounded-lg text-red-100 text-sm flex items-center gap-2">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-14 text-base font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                מתחבר...
              </>
            ) : (
              <>
                <span>התחבר</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
              </>
            )}
          </Button>
        </form>

        <div className="text-center text-sm text-app-muted">
          עדיין לא רשום?{' '}
          <Link href="/membership" className="text-electric-blue hover:underline font-medium">
            הירשם כאן
          </Link>
        </div>
      </Card>
    </div>
  );
}

