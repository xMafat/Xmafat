'use client';

import { useRouter } from 'next/navigation';
import { TermsModal } from '@/components/ui/terms-modal';

export default function TermsPage() {
  const router = useRouter();

  return (
    <>
      <div className="min-h-[30vh] bg-slate-black" aria-hidden />
      <TermsModal open onClose={() => router.push('/')} />
    </>
  );
}
