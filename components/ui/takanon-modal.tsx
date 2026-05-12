'use client';

import { useState } from 'react';
import { LegalModalBase } from '@/components/ui/legal-modal-base';

function TakanonModalContent() {
  return (
    <div className="space-y-4 text-right">
      <div className="flex flex-wrap items-center justify-end gap-3">
        <a
          href="/takanon.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-electric-blue hover:text-electric-blue/80 transition-colors duration-200"
        >
          פתיחה בלשונית חדשה
        </a>
        <a
          href="/takanon.pdf"
          download
          className="text-sm text-electric-blue hover:text-electric-blue/80 transition-colors duration-200"
        >
          הורדת PDF
        </a>
      </div>
      <iframe
        src="/takanon.pdf"
        title="תקנון עמותה"
        className="w-full h-[70vh] rounded-lg border border-app-border bg-white"
      />
    </div>
  );
}

interface TakanonModalProps {
  open: boolean;
  onClose: () => void;
}

export function TakanonModal({ open, onClose }: TakanonModalProps) {
  return (
    <LegalModalBase
      open={open}
      onClose={onClose}
      title="תקנון"
      maxWidthClassName="max-w-4xl"
    >
      <TakanonModalContent />
    </LegalModalBase>
  );
}

interface TakanonModalTriggerProps {
  className?: string;
}

export function TakanonModalTrigger({ className }: TakanonModalTriggerProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ??
          'bg-transparent border-0 p-0 font-inherit cursor-pointer text-right text-app-muted hover:text-app-fg transition-colors duration-200 text-sm'
        }
      >
        תקנון עמותה
      </button>
      <TakanonModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}

