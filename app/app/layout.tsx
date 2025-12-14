import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { MemberNavigation } from '@/components/ui/member-navigation';
import { prisma } from '@/lib/prisma';

export default async function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session || (session.user.role !== 'MEMBER' && session.user.role !== 'ADMIN')) {
    redirect('/login');
  }

  // For MEMBER role, verify member status is APPROVED
  if (session.user.role === 'MEMBER') {
    const member = await prisma.member.findUnique({
      where: { userId: session.user.id },
    });

    if (!member || member.status !== 'APPROVED') {
      redirect('/login?error=not-approved');
    }
  }

  return (
    <div className="min-h-screen bg-slate-black text-white" dir="rtl">
      <MemberNavigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
    </div>
  );
}

