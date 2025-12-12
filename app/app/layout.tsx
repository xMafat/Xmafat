import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { MemberNavigation } from '@/components/ui/member-navigation';

export default async function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  // #region agent log
  await fetch('http://127.0.0.1:7243/ingest/9fb7009c-5b97-4aad-8251-49ee87925707', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sessionId: 'debug-session',
      runId: 'pre-fix',
      hypothesisId: 'H2',
      location: 'app/app/layout.tsx:MemberLayout',
      message: 'session check',
      data: { hasSession: !!session, role: session?.user?.role ?? null },
      timestamp: Date.now(),
    }),
  }).catch(() => {});
  // #endregion

  if (!session || (session.user.role !== 'MEMBER' && session.user.role !== 'ADMIN')) {
    // #region agent log
    await fetch('http://127.0.0.1:7243/ingest/9fb7009c-5b97-4aad-8251-49ee87925707', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: 'debug-session',
        runId: 'pre-fix',
        hypothesisId: 'H2',
        location: 'app/app/layout.tsx:MemberLayout',
        message: 'redirect triggered',
        data: { hasSession: !!session, role: session?.user?.role ?? null },
        timestamp: Date.now(),
      }),
    }).catch(() => {});
    // #endregion
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-slate-black text-white" dir="rtl">
      <MemberNavigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
    </div>
  );
}

