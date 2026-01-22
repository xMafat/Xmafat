import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        registrations: {
          include: {
            member: true,
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!event) {
      return NextResponse.json({ error: 'אירוע לא נמצא' }, { status: 404 });
    }

    // Generate CSV
    const headers = ['שם מלא', 'אימייל', 'סטטוס הרשמה', 'תאריך הרשמה', 'הערות'];
    const rows = event.registrations.map((registration) => [
      registration.member.fullName,
      registration.member.email,
      registration.status,
      new Date(registration.createdAt).toLocaleDateString('he-IL'),
      registration.notes || '',
    ]);

    // CSV content with BOM for Hebrew support
    const csvContent = [
      '\uFEFF' + headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="event-${event.title}-participants-${new Date().toISOString().split('T')[0]}.csv"`,
      },
    });
  } catch (error) {
    console.error('Error exporting participants:', error);
    return NextResponse.json({ error: 'שגיאה בייצוא' }, { status: 500 });
  }
}
