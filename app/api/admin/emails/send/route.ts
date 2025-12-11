import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { sendEmail } from '@/lib/email';
import { z } from 'zod';

const sendEmailSchema = z.object({
  to: z.enum(['all', 'filtered', 'single']),
  memberId: z.string().optional(),
  filters: z
    .object({
      status: z.enum(['PENDING', 'APPROVED', 'REJECTED']).optional(),
    })
    .optional(),
  subject: z.string().min(1, 'נושא חובה').max(200, 'נושא לא יכול להיות יותר מ-200 תווים'),
  html: z.string().min(1, 'תוכן חובה'),
  templateId: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    const body = await req.json();
    const validationResult = sendEmailSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'נתונים לא תקינים', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Get recipients based on type
    let recipients: { email: string; name: string }[] = [];

    if (data.to === 'all') {
      const members = await prisma.member.findMany({
        where: { status: 'APPROVED' },
        select: { email: true, fullName: true },
      });
      recipients = members.map((m) => ({ email: m.email, name: m.fullName }));
    } else if (data.to === 'filtered' && data.filters) {
      const where: any = {};
      if (data.filters.status) {
        where.status = data.filters.status;
      }
      const members = await prisma.member.findMany({
        where,
        select: { email: true, fullName: true },
      });
      recipients = members.map((m) => ({ email: m.email, name: m.fullName }));
    } else if (data.to === 'single' && data.memberId) {
      const member = await prisma.member.findUnique({
        where: { id: data.memberId },
        select: { email: true, fullName: true },
      });
      if (member) {
        recipients = [{ email: member.email, name: member.fullName }];
      }
    }

    if (recipients.length === 0) {
      return NextResponse.json({ error: 'לא נמצאו נמענים' }, { status: 400 });
    }

    // Send emails
    const results = await Promise.allSettled(
      recipients.map((recipient) => {
        // Replace template variables
        let html = data.html;
        html = html.replace(/\{\{name\}\}/g, recipient.name);
        html = html.replace(/\{\{email\}\}/g, recipient.email);

        return sendEmail(recipient.email, data.subject, html);
      })
    );

    const successful = results.filter((r) => r.status === 'fulfilled' && r.value.success).length;
    const failed = results.length - successful;

    return NextResponse.json({
      message: `נשלחו ${successful} אימיילים, ${failed} נכשלו`,
      total: recipients.length,
      successful,
      failed,
    });
  } catch (error) {
    console.error('Error sending emails:', error);
    return NextResponse.json({ error: 'שגיאה בשליחת אימיילים' }, { status: 500 });
  }
}
