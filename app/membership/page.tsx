'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { membershipSchema, type MembershipFormData } from '@/lib/validation';
import Link from 'next/link';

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
      <div className="min-h-screen flex items-center justify-center bg-gray-50" dir="rtl">
        <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md text-center">
          <div className="mb-4">
            <svg
              className="mx-auto h-12 w-12 text-green-500"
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
          <h2 className="text-2xl font-bold mb-4">ההרשמה התקבלה בהצלחה!</h2>
          <p className="text-gray-700 mb-6">
            בקשתך נשלחה ונבדקת. תקבל עדכון במייל ברגע שהבקשה תאושר.
          </p>
          <Link
            href="/"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            חזרה לעמוד הבית
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12" dir="rtl">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-md rounded-lg p-8">
          <h1 className="text-3xl font-bold mb-6 text-center">הצטרפות לעמותה</h1>

          {/* Eligibility Text */}
          <div className="bg-blue-50 border-r-4 border-blue-600 p-4 mb-8">
            <p className="text-gray-800 font-semibold mb-2">זכאות להצטרפות:</p>
            <p className="text-gray-700">
              זכאים להצטרף לעמותה כל מי ששירת/ה ושוחרר/ה או פרש/ה ממסגרת מפא״ת לרבות אזרחים
              ששירתו במפא״ת למעלה מ־3 שנים
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                שם מלא <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                {...register('fullName')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                dir="rtl"
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                כתובת אימייל <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                {...register('email')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                dir="ltr"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Self-Declaration Checkbox */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <label className="flex items-start">
                <input
                  type="checkbox"
                  {...register('selfDeclarationConfirmed')}
                  className="mt-1 ml-3 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700">
                  אני מאשר/ת כי שירתתי/שירתתי במפא״ת ושוחררתי/פרשתי ממסגרת מפא״ת, או ששירתתי
                  במפא״ת למעלה מ-3 שנים כאזרח <span className="text-red-500">*</span>
                </span>
              </label>
              {errors.selfDeclarationConfirmed && (
                <p className="mt-2 text-sm text-red-600">
                  {errors.selfDeclarationConfirmed.message}
                </p>
              )}
            </div>

            {/* Optional Message */}
            <div>
              <label htmlFor="optionalMessage" className="block text-sm font-medium text-gray-700 mb-2">
                הודעה (אופציונלי)
              </label>
              <textarea
                id="optionalMessage"
                {...register('optionalMessage')}
                rows={3}
                maxLength={500}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                dir="rtl"
                placeholder="הודעה קצרה (1-2 משפטים)"
              />
              {errors.optionalMessage && (
                <p className="mt-1 text-sm text-red-600">{errors.optionalMessage.message}</p>
              )}
            </div>

            {/* CAPTCHA Placeholder */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                אימות אנושי <span className="text-red-500">*</span>
              </label>
              <div className="bg-gray-100 p-4 rounded-lg text-center">
                <p className="text-sm text-gray-600 mb-2">CAPTCHA יוטמע כאן (Turnstile/hCaptcha)</p>
                <input
                  type="hidden"
                  {...register('captchaToken')}
                  value="placeholder-token"
                />
              </div>
              {errors.captchaToken && (
                <p className="mt-1 text-sm text-red-600">{errors.captchaToken.message}</p>
              )}
            </div>

            {/* Privacy Policy Link */}
            <div className="text-sm text-gray-600">
              <p>
                על ידי שליחת הטופס, אתה מסכים ל
                <Link href="/privacy" className="text-blue-600 hover:underline">
                  {' '}
                  מדיניות הפרטיות{' '}
                </Link>
                שלנו. המידע שלך מוגן ומוצפן.
              </p>
            </div>

            {/* Error Message */}
            {submitStatus === 'error' && (
              <div className="bg-red-50 border-r-4 border-red-600 p-4 rounded">
                <p className="text-red-800">{errorMessage}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !selfDeclarationConfirmed}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
            >
              {isSubmitting ? 'שולח...' : 'שלח בקשה'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

