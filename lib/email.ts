import { Resend } from 'resend';
import { prisma } from './prisma';
import { EmailStatus } from '@prisma/client';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(
  to: string,
  subject: string,
  html: string,
  text?: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    // Log email attempt
    const emailLog = await prisma.emailLog.create({
      data: {
        to,
        subject,
        status: 'QUEUED',
      },
    });

    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || 'noreply@xmafat.org',
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, ''),
    });

    if (error) {
      await prisma.emailLog.update({
        where: { id: emailLog.id },
        data: {
          status: 'FAILED',
          error: error.message,
        },
      });
      return { success: false, error: error.message };
    }

    await prisma.emailLog.update({
      where: { id: emailLog.id },
      data: {
        status: 'SENT',
        sentAt: new Date(),
      },
    });

    return { success: true, messageId: data?.id };
  } catch (error) {
    console.error('Email sending error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export async function sendMemberApprovalEmail(email: string, name: string) {
  const html = `
    <div dir="rtl">
      <h1>ברוך הבא לעמותת Xmafat!</h1>
      <p>שלום ${name},</p>
      <p>בקשתך לחברות בעמותה אושרה! אתה יכול כעת להתחבר ולגשת לאזור החברים.</p>
      <p><a href="${process.env.NEXTAUTH_URL}/login">התחבר כאן</a></p>
    </div>
  `;

  return sendEmail(email, 'בקשתך לחברות אושרה - Xmafat', html);
}

export async function sendMemberRejectionEmail(email: string, name: string) {
  const html = `
    <div dir="rtl">
      <h1>עדכון על בקשת החברות</h1>
      <p>שלום ${name},</p>
      <p>לצערנו, בקשתך לחברות בעמותה לא אושרה.</p>
      <p>לשאלות נוספות, אנא צרו קשר דרך עמוד צור קשר באתר.</p>
    </div>
  `;

  return sendEmail(email, 'עדכון על בקשת החברות - Xmafat', html);
}

export async function sendEventConfirmationEmail(
  email: string,
  name: string,
  eventTitle: string,
  eventDate: Date
) {
  const html = `
    <div dir="rtl">
      <h1>הרשמה לאירוע אושרה</h1>
      <p>שלום ${name},</p>
      <p>נרשמת בהצלחה לאירוע: ${eventTitle}</p>
      <p>תאריך האירוע: ${new Date(eventDate).toLocaleDateString('he-IL')}</p>
      <p>נשמח לראותך באירוע!</p>
    </div>
  `;

  return sendEmail(email, `הרשמה לאירוע: ${eventTitle}`, html);
}

