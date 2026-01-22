import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const processSchema = z.object({
  isProcessed: z.boolean(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    const body = await req.json();
    const validationResult = processSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'נתונים לא תקינים', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const { isProcessed } = validationResult.data;

    await prisma.supportSubmission.update({
      where: { id },
      data: { isProcessed },
    });

    return NextResponse.json({ message: 'סטטוס עודכן בהצלחה' });
  } catch (error) {
    console.error('Error updating support submission:', error);
    return NextResponse.json({ error: 'שגיאה בעדכון סטטוס' }, { status: 500 });
  }
}
