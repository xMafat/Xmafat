'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { supportSchema, type SupportFormData } from '@/lib/validation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function SupportPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SupportFormData>({
    resolver: zodResolver(supportSchema),
  });

  const onSubmit = async (data: SupportFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/support/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('שגיאה בשליחת הטופס');
      }

      setSubmitStatus('success');
      reset();
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-app-bg text-app-fg py-section" dir="rtl">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-4 animate-fade-in">
          <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">תמיכה ושיתופי פעולה</h1>
          <p className="text-body-mobile md:text-body text-app-muted max-w-3xl mx-auto">
            העמותה מתקיימת בזכות תמיכתכם. כל תרומה מסייעת לנו להמשיך ולפעול למען קהילת בוגרי מפא״ת.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 animate-slide-up">
          <Card className="bg-app-glass border-app-border text-app-fg h-full">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-electric-blue/20 flex items-center justify-center text-electric-blue flex-shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-h3-mobile md:text-h3 font-display font-bold mb-3">איך אפשר לעזור?</h2>
              </div>
            </div>
            <ul className="space-y-3 text-app-muted text-body-mobile">
              <li className="flex items-start gap-2">
                <span className="text-electric-blue mt-1">•</span>
                <span>חסויות לאירועים ויוזמות קהילתיות</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-electric-blue mt-1">•</span>
                <span>שיתופי פעולה מקצועיים</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-electric-blue mt-1">•</span>
                <span>התנדבות ותרומת זמן מומחים</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-electric-blue mt-1">•</span>
                <span>תרומה חד-פעמית או חודשית (<span className="text-red-500">יתאפשר בקרוב</span>)</span>
              </li>
            </ul>
            <p className="mt-6 pt-4 border-t border-app-border text-app-muted text-sm">
              כל תמיכה מקדמת את העמותה ומסייעת ליצירת ערך לבוגרים ולחברה הישראלית.
            </p>
          </Card>

          <Card className="bg-app-glass border-app-border text-app-fg h-full">
            <h2 className="text-h3-mobile md:text-h3 font-display font-bold mb-6">טופס פנייה</h2>

            {submitStatus === 'success' && (
              <div className="bg-green-500/20 border-r-4 border-green-500 p-4 rounded-lg mb-6 text-green-100 text-sm flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                הטופס נשלח בהצלחה! נחזור אליכם בהקדם.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="bg-red-500/20 border-r-4 border-red-500 p-4 rounded-lg mb-6 text-red-100 text-sm flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                שגיאה בשליחת הטופס. אנא נסה שוב.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-semibold text-app-fg flex items-center gap-1">
                  שם מלא <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    id="name"
                    type="text"
                    dir="rtl"
                    {...register('name')}
                    className="w-full h-14 px-4 pr-12 rounded-xl border border-app-field-border bg-app-glass text-app-fg placeholder:text-app-muted/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all"
                    placeholder="הכנס שם מלא"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-app-muted pointer-events-none">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </span>
                </div>
                {errors.name && (
                  <p className="text-sm text-red-400 flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-semibold text-app-fg flex items-center gap-1">
                  כתובת אימייל <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    dir="ltr"
                    {...register('email')}
                    className="w-full h-14 px-4 pl-12 rounded-xl border border-app-field-border bg-app-glass text-app-fg placeholder:text-app-muted/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all"
                    placeholder="your@email.com"
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-app-muted pointer-events-none">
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

              <div className="space-y-2">
                <label htmlFor="type" className="text-sm font-semibold text-app-fg flex items-center gap-1">
                  סוג פנייה <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <select
                    id="type"
                    {...register('type')}
                    className="w-full h-14 px-4 pr-12 rounded-xl border border-app-field-border bg-app-glass text-app-fg focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all appearance-none cursor-pointer"
                  >
                    <option value="donation" className="bg-app-option">תרומה</option>
                    <option value="sponsorship" className="bg-app-option">חסות</option>
                    <option value="collaboration" className="bg-app-option">שיתוף פעולה</option>
                  </select>
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-app-muted pointer-events-none">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
                {errors.type && (
                  <p className="text-sm text-red-400 flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {errors.type.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-app-fg">
                  הודעה <span className="text-app-muted font-normal">(אופציונלי)</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  dir="rtl"
                  {...register('message')}
                  className="w-full min-h-[100px] px-4 py-4 rounded-xl border border-app-field-border bg-app-glass text-app-fg placeholder:text-app-muted/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all resize-none"
                  placeholder="כתוב את ההודעה שלך כאן..."
                />
                {errors.message && (
                  <p className="text-sm text-red-400 flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {errors.message.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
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
                    <span>שלח הודעה</span>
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
    </div>
  );
}

