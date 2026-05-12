'use client';

import { useRouter } from 'next/navigation';
import { AccessibilityModal } from '@/components/ui/accessibility-modal';

export default function AccessibilityPage() {
  const router = useRouter();

  return (
    <>
      <div className="min-h-[30vh] bg-app-bg" aria-hidden />
      <AccessibilityModal open onClose={() => router.push('/')} />
    </>
  );
}
