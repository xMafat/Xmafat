import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    const members = await prisma.member.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        user: true,
      },
    });

    // Generate CSV
    const headers = ['שם מלא', 'אימייל', 'סטטוס', 'תאריך הרשמה', 'אימייל מאומת'];
    const rows = members.map((member) => [
      member.fullName,
      member.email,
      member.status === 'APPROVED' ? 'מאושר' : member.status === 'PENDING' ? 'ממתין' : 'נדחה',
      new Date(member.createdAt).toLocaleDateString('he-IL'),
      member.user?.emailVerified ? 'כן' : 'לא',
    ]);

    // CSV content with BOM for Hebrew support
    const csvContent = [
      '\uFEFF' + headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="members-${new Date().toISOString().split('T')[0]}.csv"`,
      },
    });
  } catch (error) {
    console.error('Error exporting members:', error);
    return NextResponse.json({ error: 'שגיאה בייצוא' }, { status: 500 });
  }
}
