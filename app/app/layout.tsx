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

  if (!session || (session.user.role !== 'MEMBER' && session.user.role !== 'ADMIN')) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <MemberNavigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
    </div>
  );
}

