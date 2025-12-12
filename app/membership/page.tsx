'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { membershipSchema, type MembershipFormData } from '@/lib/validation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function MembershipPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<MembershipFormData>({
    resolver: zodResolver(membershipSchema),
    defaultValues: {
      selfDeclarationConfirmed: false,
    },
  });

  const selfDeclarationConfirmed = watch('selfDeclarationConfirmed');

  const onSubmit = async (data: MembershipFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      // Verify CAPTCHA (this would be implemented with Turnstile/hCaptcha)
      // For now, we'll add a placeholder
      if (!data.captchaToken) {
        throw new Error('יש להשלים את ה-CAPTCHA');
      }

      const response = await fetch('/api/membership/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'שגיאה בהרשמה');
      }

      setSubmitStatus('success');
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'שגיאה בהרשמה');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-black" dir="rtl">
        <Card className="max-w-md w-full bg-white/5 border-white/10 p-8 text-center space-y-6 animate-fade-in">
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
          <h2 className="text-2xl font-display font-bold text-white">ההרשמה התקבלה בהצלחה!</h2>
          <p className="text-silver-gray text-body-mobile">
            בקשתך נשלחה ונבדקת. תקבל עדכון במייל ברגע שהבקשה תאושר.
          </p>
          <Link href="/" className="inline-block">
            <Button className="mt-4">חזרה לעמוד הבית</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-black text-white py-section" dir="rtl">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3 animate-fade-in">
          <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-white">הצטרפות לעמותה</h1>
          <p className="text-body-mobile md:text-body text-silver-gray max-w-2xl mx-auto">
            הצטרף לקהילה המקצועית של בוגרי מפא״ת. מלא את הפרטים ונחזור אליך עם אישור חברות.
          </p>
        </div>

        <Card className="bg-white/5 border-white/10 p-8 space-y-8 animate-slide-up">
          <div className="bg-electric-blue/20 border-r-4 border-electric-blue p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-electric-blue/30 flex items-center justify-center text-electric-blue flex-shrink-0 mt-0.5">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold mb-2">זכאות להצטרפות:</p>
                <p className="text-silver-gray text-body-mobile">
                  זכאים להצטרף לעמותה כל מי ששירת/ה ושוחרר/ה או פרש/ה ממסגרת מפא״ת לרבות אזרחים ששירתו במפא״ת למעלה
                  מ־3 שנים.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="fullName" className="text-sm font-semibold text-white flex items-center gap-1">
                  שם מלא <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    id="fullName"
                    type="text"
                    dir="rtl"
                    {...register('fullName')}
                    className="w-full h-14 px-4 pr-12 rounded-xl border border-white/20 bg-white/5 text-white placeholder-silver-gray/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all"
                    placeholder="הכנס שם מלא"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-silver-gray pointer-events-none">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </span>
                </div>
                {errors.fullName && (
                  <p className="text-sm text-red-400 flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {errors.fullName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-semibold text-white flex items-center gap-1">
                  כתובת אימייל <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    dir="ltr"
                    {...register('email')}
                    className="w-full h-14 px-4 pl-12 rounded-xl border border-white/20 bg-white/5 text-white placeholder-silver-gray/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all"
                    placeholder="your@email.com"
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-silver-gray pointer-events-none">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                </div>
                {errors.email && (
                  <p className="text-sm text-red-400 flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="optionalMessage" className="text-sm font-semibold text-white">
                הודעה <span className="text-silver-gray font-normal">(אופציונלי)</span>
              </label>
              <textarea
                id="optionalMessage"
                rows={3}
                maxLength={500}
                dir="rtl"
                placeholder="הודעה קצרה (1-2 משפטים)"
                {...register('optionalMessage')}
                className="w-full min-h-[100px] px-4 py-4 rounded-xl border border-white/20 bg-white/5 text-white placeholder-silver-gray/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all resize-none"
              />
              {errors.optionalMessage && (
                <p className="text-sm text-red-400 flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {errors.optionalMessage.message}
                </p>
              )}
            </div>

            <div className="bg-white/5 border border-white/20 rounded-xl p-4 space-y-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('selfDeclarationConfirmed')}
                  className="mt-1 h-5 w-5 text-electric-blue focus:ring-electric-blue/50 border-white/30 rounded bg-white/5 checked:bg-electric-blue checked:border-electric-blue"
                />
                <span className="text-sm text-white">
                  אני מאשר/ת כי שירתתי/שירתתי במפא״ת ושוחררתי/פרשתי ממסגרת מפא״ת, או ששירתתי במפא״ת למעלה מ-3 שנים
                  כאזרח <span className="text-red-400">*</span>
                </span>
              </label>
              {errors.selfDeclarationConfirmed && (
                <p className="text-sm text-red-400 flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {errors.selfDeclarationConfirmed.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-white flex items-center gap-1">
                אימות אנושי <span className="text-red-400">*</span>
              </label>
              <div className="bg-white/5 border border-white/20 rounded-xl p-6 text-center text-sm text-silver-gray">
                <div className="flex flex-col items-center gap-2">
                  <svg className="w-8 h-8 text-silver-gray/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <p>CAPTCHA יוטמע כאן (Turnstile/hCaptcha)</p>
                </div>
                <input type="hidden" {...register('captchaToken')} value="placeholder-token" />
              </div>
              {errors.captchaToken && (
                <p className="text-sm text-red-400 flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {errors.captchaToken.message}
                </p>
              )}
            </div>

            <div className="text-sm text-silver-gray flex flex-wrap items-center gap-1">
              <span>על ידי שליחת הטופס, אתה מסכים ל</span>
              <Link href="/privacy" className="text-electric-blue hover:underline font-medium">
                מדיניות הפרטיות
              </Link>
              <span>שלנו. המידע שלך מוגן ומוצפן.</span>
            </div>

            {submitStatus === 'error' && (
              <div className="bg-red-500/20 border-r-4 border-red-500 p-4 rounded-lg text-red-100 text-sm flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                {errorMessage}
              </div>
            )}

            <Button
              type="submit"
              disabled={isSubmitting || !selfDeclarationConfirmed}
              className="w-full h-14 text-base font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  שולח...
                </>
              ) : (
                <>
                  <span>שלח בקשה</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </>
              )}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

