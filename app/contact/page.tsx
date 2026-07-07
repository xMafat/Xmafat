'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema, type ContactFormData } from '@/lib/validation';
import { executeRecaptcha } from '@/lib/recaptcha-client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SocialLinks } from '@/components/ui/social-links';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      let captchaToken: string | null = null;
      try {
        captchaToken = await executeRecaptcha('contact');
      } catch {
        // reCAPTCHA failed to load/execute (e.g. blocked); submit without a token
        // and let the server decide whether to enforce.
        captchaToken = null;
      }

      const response = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...data, captchaToken }),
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Section */}
        <div className="space-y-3 animate-fade-in">
          <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">
            אנחנו כאן לכל שאלה
          </h1>
        </div>

        {/* Info Cards Grid */}
        <div className="animate-slide-up">
          <Card className="bg-app-glass border-app-border">
            <div className="flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-electric-blue/20 flex items-center justify-center text-electric-blue">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-medium text-app-muted mb-1">אימייל</p>
                <a
                  href="mailto:info@xmafat.org"
                  className="text-sm font-semibold text-app-fg hover:text-electric-blue transition-colors truncate block"
                  dir="ltr"
                >
                  info@xmafat.org
                </a>
              </div>
            </div>
          </Card>
        </div>

        {/* Contact Form Card */}
        <Card className="bg-app-glass border-app-border animate-slide-up">
          <h2 className="text-h3-mobile md:text-h3 font-display font-bold mb-6 text-app-fg">
            שלחו לנו הודעה
          </h2>

          {submitStatus === 'success' && (
            <div className="bg-green-500/20 border-r-4 border-green-500 p-4 rounded-lg mb-6 text-green-100 text-sm flex items-center gap-2">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              ההודעה נשלחה בהצלחה! נחזור אליכם בהקדם.
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="bg-red-500/20 border-r-4 border-red-500 p-4 rounded-lg mb-6 text-red-100 text-sm flex items-center gap-2">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              שגיאה בשליחת ההודעה. אנא נסה שוב.
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name Field */}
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

            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-app-fg flex items-center gap-1">
                אימייל <span className="text-red-400">*</span>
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

            {/* Subject Field */}
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-semibold text-app-fg">
                נושא <span className="text-app-muted font-normal">(אופציונלי)</span>
              </label>
              <input
                id="subject"
                type="text"
                dir="rtl"
                {...register('subject')}
                className="w-full h-14 px-4 rounded-xl border border-app-field-border bg-app-glass text-app-fg placeholder:text-app-muted/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all"
                placeholder="במה נוכל לעזור?"
              />
              {errors.subject && (
                <p className="text-sm text-red-400 flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {errors.subject.message}
                </p>
              )}
            </div>

            {/* Message Field */}
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-semibold text-app-fg flex items-center gap-1">
                הודעה <span className="text-red-400">*</span>
              </label>
              <textarea
                id="message"
                rows={6}
                dir="rtl"
                {...register('message')}
                className="w-full min-h-[140px] px-4 py-4 rounded-xl border border-app-field-border bg-app-glass text-app-fg placeholder:text-app-muted/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all resize-none"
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

            <p className="text-xs text-app-muted text-center leading-relaxed">
              אתר זה מוגן על ידי reCAPTCHA ומדיניות ה
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-electric-blue hover:underline mx-1"
              >
                פרטיות
              </a>
              ו
              <a
                href="https://policies.google.com/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-electric-blue hover:underline mx-1"
              >
                תנאי השימוש
              </a>
              של Google חלים.
            </p>
          </form>
        </Card>

        <div className="flex flex-col items-center gap-3 pt-4 animate-fade-in">
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}

