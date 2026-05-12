import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { MemberSearchClient } from '@/components/admin/member-search-client';

export const dynamic = 'force-dynamic';

export default async function AdminMembersPage({
  searchParams,
}: {
  searchParams: { search?: string; status?: string };
}) {
  const search = searchParams.search || '';
  const statusFilter = searchParams.status || 'ALL';

  const where: any = {};

  if (search) {
    where.OR = [
      { fullName: { contains: search, mode: 'insensitive' } },
      { email: { contains: search, mode: 'insensitive' } },
    ];
  }

  if (statusFilter !== 'ALL') {
    where.status = statusFilter;
  }

  const members = await prisma.member.findMany({
    where,
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      user: true,
    },
  });

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">ניהול חברים</h1>
        <Link
          href="/api/admin/members/export"
          className="bg-electric-blue text-white px-4 py-2 rounded-button hover:bg-electric-blue/90 hover:shadow-glow hover:scale-105 transition-all duration-300"
        >
          ייצא ל-CSV
        </Link>
      </div>

      <MemberSearchClient members={members} />
    </div>
  );
}
