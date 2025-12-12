import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { MemberStatus } from '@prisma/client';
import { sendMemberApprovalEmail, sendMemberRejectionEmail } from '@/lib/email';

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
    const { status } = body;

    if (!['PENDING', 'APPROVED', 'REJECTED'].includes(status)) {
      return NextResponse.json({ error: 'סטטוס לא תקין' }, { status: 400 });
    }

    const member = await prisma.member.findUnique({
      where: { id },
    });

    if (!member) {
      return NextResponse.json({ error: 'חבר לא נמצא' }, { status: 404 });
    }

    await prisma.member.update({
      where: { id },
      data: { status: status as MemberStatus },
    });

    // Send email notification to member
    try {
      if (status === 'APPROVED') {
        await sendMemberApprovalEmail(member.email, member.fullName);
      } else if (status === 'REJECTED') {
        await sendMemberRejectionEmail(member.email, member.fullName);
      }
    } catch (error) {
      console.error('Error sending email notification:', error);
      // Don't fail the request if email fails
    }

    return NextResponse.json({ message: 'סטטוס עודכן בהצלחה' });
  } catch (error) {
    console.error('Error updating member status:', error);
    return NextResponse.json({ error: 'שגיאה בשרת' }, { status: 500 });
  }
}

