'use client';

import Link from 'next/link';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

function TermsModalContent() {
  return (
    <div className="prose prose-invert max-w-none space-y-6 text-right">
      <section>
        <h2 className="text-xl font-display font-bold text-white mb-3">הסכמה לתנאים</h2>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          על ידי שימוש באתר זה, אתה מסכים לתנאי השימוש המפורטים להלן. אם אינך מסכים לתנאים אלה, אנא אל
          תשתמש באתר.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-3">שימוש באתר</h2>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          אתה מתחייב להשתמש באתר למטרות חוקיות בלבד ובאופן שלא יפגע בזכויותיהם של אחרים.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-3">זכאות לחברות</h2>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          שירות במפא&quot;ת במשך שנה אחת לפחות, שירות חובה או שירות קבע או שירות לאומי או עובד/ת משרד
          הביטחון אשר סיימו את השירות/עבודה במפא&quot;ת.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-3">אחריות חברי העמותה</h2>
        <p className="text-silver-gray text-body-mobile leading-relaxed">חברי העמותה מתחייבים:</p>
        <ul className="list-disc list-inside text-silver-gray text-body-mobile space-y-2 mr-4 leading-relaxed">
          <li>לספק מידע נכון ומדויק</li>
          <li>לשמור על סודיות פרטי התחברות</li>
          <li>לכבד את זכויותיהם של חברים אחרים</li>
          <li>לפעול בהתאם לכללי העמותה</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-3">שינויים בתנאים</h2>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          אנו שומרים לעצמנו את הזכות לעדכן את תנאי השימוש מעת לעת. שינויים ייכנסו לתוקף עם פרסומם באתר.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-display font-bold text-white mb-3">יצירת קשר</h2>
        <p className="text-silver-gray text-body-mobile leading-relaxed">
          לשאלות בנוגע לתנאי השימוש, אנא צרו קשר דרך{' '}
          <Link href="/contact" className="text-electric-blue hover:underline">
            עמוד צור קשר
          </Link>
          .
        </p>
      </section>

      <section>
        <p className="text-sm text-silver-gray/80 mt-6">
          עודכן לאחרונה: {new Date().toLocaleDateString('he-IL')}
        </p>
      </section>
    </div>
  );
}

interface TermsModalProps {
  open: boolean;
  onClose: () => void;
}

export function TermsModal({ open, onClose }: TermsModalProps) {
  const [mounted, setMounted] = useState(false);
  const titleId = useId();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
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
  }, [open, close]);

  if (!mounted || !open) return null;

  return createPortal(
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
          className="relative z-10 my-auto w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl border border-white/10 bg-deep-navy shadow-glass p-6 md:p-8 text-right"
          dir="rtl"
        >
          <div className="flex items-start justify-between gap-4 mb-6">
            <h2 id={titleId} className="text-h3-mobile md:text-h3 font-display font-bold text-white">
              תנאי שימוש
            </h2>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={close}
              className="p-2 rounded-button text-silver-gray hover:text-white hover:bg-white/10 transition-colors shrink-0"
              aria-label="סגור"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <TermsModalContent />
        </div>
      </div>
    </div>,
    document.body
  );
}

interface TermsModalTriggerProps {
  className?: string;
}

export function TermsModalTrigger({ className }: TermsModalTriggerProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ??
          'bg-transparent border-0 p-0 font-inherit cursor-pointer text-right text-silver-gray hover:text-white transition-colors duration-200 text-sm'
        }
      >
        תנאי שימוש
      </button>
      <TermsModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
