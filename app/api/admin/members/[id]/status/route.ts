import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { MemberStatus } from '@prisma/client';
import { sendMemberApprovalEmail, sendMemberRejectionEmail } from '@/lib/email';
import crypto from 'crypto';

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
      include: { user: true },
    });

    if (!member) {
      return NextResponse.json({ error: 'חבר לא נמצא' }, { status: 404 });
    }

    // If approving, create User account if it doesn't exist and send email
    if (status === 'APPROVED') {
      // Check if User account already exists for this email
      let user = await prisma.user.findUnique({
        where: { email: member.email },
      });

      // Create User account if it doesn't exist
      if (!user) {
        user = await prisma.user.create({
          data: {
            email: member.email,
            name: member.fullName,
            role: 'MEMBER',
            // Password will be null - user will set it via token
          },
        });
      }

      // Link Member to User (update userId if not already linked)
      await prisma.member.update({
        where: { id },
        data: {
          userId: user.id,
          status: status as MemberStatus,
        },
      });

      // Generate secure password setup token
      const token = crypto.randomBytes(32).toString('hex');
      const expires = new Date();
      expires.setHours(expires.getHours() + 24); // Token expires in 24 hours

      // Delete any existing tokens for this email to prevent conflicts
      await prisma.verificationToken.deleteMany({
        where: { identifier: member.email },
      });

      // Store new token in VerificationToken table
      await prisma.verificationToken.create({
        data: {
          identifier: member.email,
          token,
          expires,
        },
      });

      // Always send password setup email when approving
      let emailSent = false;
      let emailError: string | undefined;
      let emailLogId: string | undefined;
      let emailMessageId: string | undefined;
      
      try {
        console.log('[APPROVAL] Sending approval email to:', member.email);
        const emailResult = await sendMemberApprovalEmail(member.email, member.fullName, token);
        emailSent = emailResult.success;
        emailLogId = emailResult.logId;
        emailMessageId = emailResult.messageId;
        
        if (!emailResult.success) {
          emailError = emailResult.error;
          console.error('[APPROVAL] Email send failed:', {
            email: member.email,
            error: emailResult.error,
            logId: emailResult.logId,
          });
        } else {
          console.log('[APPROVAL] Email sent successfully:', {
            email: member.email,
            messageId: emailResult.messageId,
            logId: emailResult.logId,
          });
        }
      } catch (error) {
        emailError = error instanceof Error ? error.message : 'Unknown error';
        console.error('[APPROVAL] Exception sending approval email:', {
          email: member.email,
          error: emailError,
        });
      }

      // Get email log details if available
      let emailLogDetails = null;
      if (emailLogId) {
        try {
          emailLogDetails = await prisma.emailLog.findUnique({
            where: { id: emailLogId },
            select: {
              id: true,
              status: true,
              error: true,
              sentAt: true,
              createdAt: true,
            },
          });
        } catch (logError) {
          console.error('[APPROVAL] Failed to fetch email log:', logError);
        }
      }

      // Return response with detailed email status
      return NextResponse.json({
        message: emailSent
          ? 'סטטוס עודכן בהצלחה ואימייל נשלח למשתמש'
          : 'סטטוס עודכן בהצלחה, אך הייתה בעיה בשליחת האימייל',
        emailSent,
        emailMessageId,
        emailLogId,
        emailLog: emailLogDetails,
        ...(emailError && { emailError }),
      });
    } else {
      // For other status changes, just update the status
      await prisma.member.update({
        where: { id },
        data: { status: status as MemberStatus },
      });

      // Send email notification to member
      try {
        if (status === 'REJECTED') {
          const emailResult = await sendMemberRejectionEmail(member.email, member.fullName);
          if (!emailResult.success) {
            console.error('Error sending rejection email:', emailResult.error);
            // Don't fail the request if email fails
          }
        }
      } catch (error) {
        console.error('Error sending email notification:', error);
        // Don't fail the request if email fails
      }
    }

    return NextResponse.json({ message: 'סטטוס עודכן בהצלחה' });
  } catch (error) {
    console.error('Error updating member status:', error);
    return NextResponse.json({ error: 'שגיאה בשרת' }, { status: 500 });
  }
}

