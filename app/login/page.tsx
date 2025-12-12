'use client';

import { useState, useEffect } from 'react';
import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [useMagicLink, setUseMagicLink] = useState(false);
  const router = useRouter();
  const { data: session, status } = useSession();

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/9fb7009c-5b97-4aad-8251-49ee87925707', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: 'debug-session',
        runId: 'pre-fix',
        hypothesisId: 'H3',
        location: 'app/login/page.tsx:passwordChange',
        message: 'password input change',
        data: { length: value.length },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion
  };

  const handleMagicToggle = (checked: boolean) => {
    setUseMagicLink(checked);
    // #region agent log
    fetch('http://127.0.0.1:7243/ingest/9fb7009c-5b97-4aad-8251-49ee87925707', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: 'debug-session',
        runId: 'pre-fix',
        hypothesisId: 'H2',
        location: 'app/login/page.tsx:magicToggle',
        message: 'magic link toggle',
        data: { checked },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion
  };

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
      // #region agent log
      fetch('http://127.0.0.1:7243/ingest/9fb7009c-5b97-4aad-8251-49ee87925707', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: 'debug-session',
          runId: 'post-fix',
          hypothesisId: 'H1',
          location: 'app/login/page.tsx:handleSubmit',
          message: 'submit start',
          data: { useMagicLink, email },
          timestamp: Date.now(),
        }),
      }).catch(() => {});
      // #endregion

      if (useMagicLink) {
        // Magic link login
        const result = await signIn('email', {
          email,
          redirect: false,
        });

        // #region agent log
        fetch('http://127.0.0.1:7243/ingest/9fb7009c-5b97-4aad-8251-49ee87925707', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: 'debug-session',
            runId: 'post-fix',
            hypothesisId: 'H1',
            location: 'app/login/page.tsx:handleSubmit',
            message: 'magic link result',
            data: { ok: result?.ok ?? null, status: result?.status ?? null, error: result?.error ?? null },
            timestamp: Date.now(),
          }),
        }).catch(() => {});
        // #endregion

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

        // #region agent log
        fetch('http://127.0.0.1:7243/ingest/9fb7009c-5b97-4aad-8251-49ee87925707', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: 'debug-session',
            runId: 'post-fix',
            hypothesisId: 'H1',
            location: 'app/login/page.tsx:handleSubmit',
            message: 'credentials result',
            data: { ok: result?.ok ?? null, status: result?.status ?? null, error: result?.error ?? null },
            timestamp: Date.now(),
          }),
        }).catch(() => {});
        // #endregion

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
    <div className="min-h-screen flex items-center justify-center bg-white py-section px-4" dir="rtl">
      <div className="max-w-md w-full bg-white/80 backdrop-blur-glass border border-white/10 shadow-glass rounded-lg p-8 space-y-6 animate-fade-in">
        <div className="text-center space-y-2">
          <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-slate-black">התחברות</h1>
          <p className="text-body-mobile text-gray-700">היכנס לאזור האישי שלך</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-black">
              כתובת אימייל
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              dir="ltr"
              className="bg-white border-gray-300 text-slate-black placeholder-gray-400 focus:border-electric-blue"
            />
          </div>

          {!useMagicLink && (
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-slate-black">
                סיסמה
              </label>
              <Input
                id="password"
                type="password"
                value={password}
            onChange={(e) => handlePasswordChange(e.target.value)}
                required
                className="bg-white border-gray-300 text-slate-black placeholder-gray-400 focus:border-electric-blue"
              />
              <Link href="/forgot-password" className="text-sm text-electric-blue hover:underline mt-1 block">
                שכחת סיסמה?
              </Link>
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="magicLink"
              checked={useMagicLink}
              onChange={(e) => handleMagicToggle(e.target.checked)}
              className="h-4 w-4 text-electric-blue focus:ring-electric-blue/50 border-gray-300 rounded ml-2"
            />
            <label htmlFor="magicLink" className="text-sm text-gray-800">
              התחברות באמצעות קישור במייל
            </label>
          </div>

          {error && (
            <div className="bg-red-50 border-r-4 border-red-500 p-4 rounded text-red-800 text-sm">
              {error}
            </div>
          )}

          <Button type="submit" disabled={isLoading} className="w-full disabled:opacity-50">
            {isLoading ? 'מתחבר...' : 'התחבר'}
          </Button>
        </form>

        <div className="text-center text-sm text-gray-700">
          עדיין לא רשום?{' '}
          <Link href="/membership" className="text-electric-blue hover:underline">
            הירשם כאן
          </Link>
        </div>
      </div>
    </div>
  );
}

