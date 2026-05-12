'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

function SetupPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [token, setToken] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const tokenParam = searchParams.get('token');
    const emailParam = searchParams.get('email');

    if (!tokenParam || !emailParam) {
      setError('קישור לא תקין. אנא השתמש בקישור שנשלח באימייל.');
      return;
    }

    setToken(tokenParam);
    setEmail(emailParam);
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Validate passwords match
    if (password !== confirmPassword) {
      setError('הסיסמאות לא תואמות');
      setIsSubmitting(false);
      return;
    }

    // Validate password strength
    if (password.length < 8) {
      setError('סיסמה חייבת להכיל לפחות 8 תווים');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/auth/setup-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token,
          email,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'שגיאה בהגדרת הסיסמה');
      }

      setSuccess(true);
      // Redirect to login after 2 seconds
      setTimeout(() => {
        router.push('/login?message=password-set');
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'שגיאה בהגדרת הסיסמה');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-app-bg py-section px-4" dir="rtl">
        <Card className="max-w-md w-full bg-app-glass border-app-border p-8 text-center space-y-6 animate-fade-in">
          <div className="mb-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
              <svg
                className="h-8 w-8 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-display font-bold text-app-fg">סיסמה הוגדרה בהצלחה!</h2>
          <p className="text-app-muted text-body-mobile">
            אתה מועבר לעמוד ההתחברות...
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-app-bg py-section px-4" dir="rtl">
      <Card className="max-w-md w-full bg-app-glass border-app-border p-8 space-y-6 animate-fade-in">
        <div className="text-center space-y-2">
          <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">הגדר סיסמה</h1>
          <p className="text-body-mobile text-app-muted">
            בקשתך לחברות אושרה! אנא הגדר את הסיסמה שלך כדי להתחיל.
          </p>
        </div>

        {error && (
          <div className="bg-red-500/20 border-r-4 border-red-500 p-4 rounded-lg text-red-100 text-sm flex items-center gap-2">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-semibold text-app-fg flex items-center gap-1">
              כתובת אימייל
            </label>
            <input
              id="email"
              type="email"
              value={email}
              readOnly
              dir="ltr"
              className="w-full h-14 px-4 rounded-xl border border-app-field-border bg-app-glass text-app-muted/70 cursor-not-allowed"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-semibold text-app-fg flex items-center gap-1">
              סיסמה חדשה <span className="text-red-400">*</span>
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
                placeholder="לפחות 8 תווים"
                minLength={8}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-app-muted pointer-events-none">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
            </div>
            <p className="text-xs text-app-muted">סיסמה חייבת להכיל לפחות 8 תווים</p>
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm font-semibold text-app-fg flex items-center gap-1">
              אימות סיסמה <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                dir="rtl"
                className="w-full h-14 px-4 pr-12 rounded-xl border border-app-field-border bg-app-glass text-app-fg placeholder:text-app-muted/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all"
                placeholder="הזן שוב את הסיסמה"
                minLength={8}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-app-muted pointer-events-none">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || !token || !email}
            className="w-full h-14 text-base font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                מגדיר...
              </>
            ) : (
              <>
                <span>הגדר סיסמה</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </>
            )}
          </Button>
        </form>

        <div className="text-center text-sm text-app-muted">
          <p>הקישור תקף ל-24 שעות בלבד.</p>
          <p className="mt-2">
            בעיות? <Link href="/contact" className="text-electric-blue hover:underline font-medium">צור קשר</Link>
          </p>
        </div>
      </Card>
    </div>
  );
}

export default function SetupPasswordPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-app-bg py-section px-4" dir="rtl">
        <Card className="max-w-md w-full bg-app-glass border-app-border p-8 text-center">
          <p className="text-app-muted">טוען...</p>
        </Card>
      </div>
    }>
      <SetupPasswordForm />
    </Suspense>
  );
}
