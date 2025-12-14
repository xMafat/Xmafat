import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { sendEmail } from '@/lib/email';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    // Find member and user
    const member = await prisma.member.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!member || !member.user) {
      return NextResponse.json({ error: 'חבר לא נמצא' }, { status: 404 });
    }

    // Generate new password
    const newPassword = Math.random().toString(36).slice(-12) + Math.random().toString(36).slice(-12);
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update user password
    await prisma.user.update({
      where: { id: member.user.id },
      data: { password: hashedPassword },
    });

    // Send email with new password
    const emailHtml = `
      <div dir="rtl">
        <h1>איפוס סיסמה</h1>
        <p>שלום ${member.fullName},</p>
        <p>סיסמתך אופסה על ידי מנהל המערכת.</p>
        <p><strong>סיסמה חדשה:</strong> ${newPassword}</p>
        <p>אנא התחבר עם הסיסמה החדשה ואנו ממליצים לשנות אותה לאחר ההתחברות.</p>
        <p><a href="${process.env.NEXTAUTH_URL}/login">התחבר כאן</a></p>
      </div>
    `;

    const emailResult = await sendEmail(
      member.email,
      'איפוס סיסמה - Xmafat',
      emailHtml
    );

    if (!emailResult.success) {
      console.error('Error sending password reset email:', emailResult.error);
      // Still return success since password was reset, but log the email failure
      return NextResponse.json({
        message: 'סיסמה אופסה, אך הייתה בעיה בשליחת האימייל',
        newPassword, // Return for admin to see (optional, can be removed for security)
        emailError: emailResult.error,
      });
    }

    return NextResponse.json({
      message: 'סיסמה אופסה ונשלחה לאימייל',
      newPassword, // Return for admin to see (optional, can be removed for security)
    });
  } catch (error) {
    console.error('Error resetting password:', error);
    return NextResponse.json({ error: 'שגיאה באיפוס סיסמה' }, { status: 500 });
  }
}
