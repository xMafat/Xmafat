'use client';

import Image from 'next/image';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const DESCRIPTION =
  'ועד מנהל - הגוף המוסמך והאחראי על ניהול ענייני העמותה';

function CommitteeList() {
  return (
    <div className="space-y-4">
      <ul className="space-y-2 text-body-mobile text-silver-gray leading-relaxed list-none">
        <li>איתי ורקוביצקי - יו&quot;ר ועד מנהל</li>
        <li>אלון בן יהודה - חבר ועד מנהל, יועץ משפטי</li>
        <li>שרון גיל חיימוב - חברת ועד מנהל, גזברית</li>
        <li>גאורגי שפירא - חבר ועד מנהל</li>
        <li>שרון ארליכמן - חבר ועד מנהל</li>
        <li>עדו דרופיבסקי - חבר ועד מנהל</li>
        <li>טל דוד - חבר ועדת ביקורת</li>
        <li>חיים כהן - חבר ועדת ביקורת, מנהל שיווק</li>
      </ul>
      <h3 className="text-base font-display font-bold text-white text-right">מובילי תוכניות</h3>
      <ul className="space-y-2 text-body-mobile text-silver-gray leading-relaxed list-none">
        <li>
          רועי שיקלר - מוביל תכנית יזמות{' '}
          <a href="mailto:xcelerate@xmafat.org" className="text-electric-blue hover:underline" dir="ltr">
            xcelerate@xmafat.org
          </a>
        </li>
        <li>
          יואב כביר - מוביל תכנית &apos;איתן&apos; (מנטורינג){' '}
          <a href="mailto:xperiance@xmafat.org" className="text-electric-blue hover:underline" dir="ltr">
            xperiance@xmafat.org
          </a>
        </li>
        <li>
          עדי כהן - מוביל תכנית בינה מלאכותית{' '}
          <a href="mailto:ai@xmafat.org" className="text-electric-blue hover:underline" dir="ltr">
            ai@xmafat.org
          </a>
        </li>
      </ul>
    </div>
  );
}

/** Renders committee list; kept as named JSX for stable reference in the dialog. */
const COMMITTEE_BODY = <CommitteeList />;

export function FooterCommitteeModal() {
  const [mode, setMode] = useState<'closed' | 'open' | 'minimized'>('closed');
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => {
    setMode('closed');
    requestAnimationFrame(() => openBtnRef.current?.focus());
  }, []);
  const open = useCallback(() => setMode('open'), []);
  const minimize = useCallback(() => setMode('minimized'), []);

  useEffect(() => {
    if (mode !== 'open') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [mode, close]);

  return (
    <>
      <p className="text-sm text-silver-gray">
        <button
          ref={openBtnRef}
          type="button"
          onClick={open}
          className="text-right w-full text-silver-gray hover:text-white underline-offset-2 hover:underline transition-colors duration-200"
        >
          {DESCRIPTION}
        </button>
      </p>

      {mounted &&
        mode === 'open' &&
        createPortal(
          <div className="fixed inset-0 z-[200] overflow-y-auto overflow-x-hidden" role="presentation">
            <div className="flex min-h-[100dvh] items-center justify-center p-4">
              <button
                type="button"
                className="fixed inset-0 z-0 bg-black/60 backdrop-blur-sm"
                aria-label="סגור"
                onClick={close}
              />
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="relative z-10 my-auto w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-xl border border-white/10 bg-deep-navy shadow-glass p-6 text-right"
                dir="rtl"
              >
                <div className="mb-4">
                  <p className="text-body-mobile text-silver-gray mb-3">אילנה אברקין - מנכ&quot;לית</p>
                  <div className="flex items-start justify-between gap-4">
                  <h2 id={titleId} className="text-lg font-display font-bold text-white pt-1">
                    ועד מנהל
                  </h2>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={minimize}
                      className="p-2 rounded-button text-silver-gray hover:text-white hover:bg-white/10 transition-colors"
                      aria-label="מזער"
                      title="מזער"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    </button>
                    <button
                      ref={closeBtnRef}
                      type="button"
                      onClick={close}
                      className="p-2 rounded-button text-silver-gray hover:text-white hover:bg-white/10 transition-colors"
                      aria-label="סגור"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  </div>
                </div>
                {COMMITTEE_BODY}
                <div className="flex justify-center pt-6 mt-4 border-t border-white/10">
                  <Image
                    src="/Logo-color-dark.png"
                    alt="XMAFAT"
                    width={48}
                    height={48}
                    className="h-12 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {mounted &&
        mode === 'minimized' &&
        createPortal(
          <div
            className="fixed bottom-4 left-4 right-4 z-[200] sm:left-auto sm:right-4 sm:w-auto max-w-md sm:max-w-lg ml-auto sm:ml-0 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-deep-navy/95 backdrop-blur-glass shadow-glass px-4 py-3"
            dir="rtl"
            role="region"
            aria-label="ועד מנהל - מצב מזער"
          >
            <span className="text-sm text-white font-medium truncate">ועד מנהל – פרטי הנהלה</span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={open}
                className="p-2 rounded-button text-silver-gray hover:text-white hover:bg-white/10 transition-colors"
                aria-label="הרחב"
                title="הרחב"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </button>
              <button
                type="button"
                onClick={close}
                className="p-2 rounded-button text-silver-gray hover:text-white hover:bg-white/10 transition-colors"
                aria-label="סגור"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
