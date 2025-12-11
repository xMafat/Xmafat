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

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const limit = parseInt(searchParams.get('limit') || '50');

    const where: any = {};
    if (status && ['QUEUED', 'SENT', 'FAILED'].includes(status)) {
      where.status = status;
    }

    const logs = await prisma.emailLog.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
      take: limit,
    });

    const stats = {
      total: await prisma.emailLog.count(),
      queued: await prisma.emailLog.count({ where: { status: 'QUEUED' } }),
      sent: await prisma.emailLog.count({ where: { status: 'SENT' } }),
      failed: await prisma.emailLog.count({ where: { status: 'FAILED' } }),
    };

    return NextResponse.json({ logs, stats });
  } catch (error) {
    console.error('Error fetching email logs:', error);
    return NextResponse.json({ error: 'שגיאה בטעינת לוגים' }, { status: 500 });
  }
}
