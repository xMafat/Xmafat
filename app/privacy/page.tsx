'use client';

import { useRouter } from 'next/navigation';
import { PrivacyModal } from '@/components/ui/privacy-modal';

export default function PrivacyPage() {
  const router = useRouter();

  return (
    <>
      <div className="min-h-[30vh] bg-slate-black" aria-hidden />
      <PrivacyModal open onClose={() => router.push('/')} />
    </>
  );
}
