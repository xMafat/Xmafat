'use client';

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface LegalModalBaseProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Wider modals for long legal text (e.g. תקנון) */
  maxWidthClassName?: string;
}

export function LegalModalBase({
  open,
  onClose,
  title,
  children,
  maxWidthClassName = 'max-w-2xl',
}: LegalModalBaseProps) {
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
          className={`relative z-10 my-auto w-full ${maxWidthClassName} max-h-[85vh] overflow-y-auto rounded-xl border border-app-border bg-app-modal shadow-glass p-6 md:p-8 text-right`}
          dir="rtl"
        >
          <div className="flex items-start justify-between gap-4 mb-6">
            <h2 id={titleId} className="text-h3-mobile md:text-h3 font-display font-bold text-app-fg">
              {title}
            </h2>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={close}
              className="p-2 rounded-button text-app-muted hover:text-app-fg hover:bg-app-glass transition-colors shrink-0"
              aria-label="סגור"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
