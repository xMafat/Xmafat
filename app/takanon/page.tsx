'use client';

import { useRouter } from 'next/navigation';
import { TakanonModal } from '@/components/ui/takanon-modal';

export default function TakanonPage() {
  const router = useRouter();

  return (
    <>
      <div className="min-h-[30vh] bg-slate-black" aria-hidden />
      <TakanonModal open onClose={() => router.push('/')} />
    </>
  );
}
