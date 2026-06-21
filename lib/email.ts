import { Resend } from 'resend';
import { prisma } from './prisma';

// Lazy initialization of Resend to avoid errors during build
let resendInstance: Resend | null = null;

function getResend(): Resend | null {
  if (resendInstance) {
    return resendInstance;
  }

  const apiKey = process.env.RESEND_API_KEY;
  
  // During build, RESEND_API_KEY might not be available
  // Return null and handle it in sendEmail function
  if (!apiKey) {
    return null;
  }

  resendInstance = new Resend(apiKey);
  return resendInstance;
}

// Validate email configuration (only warn, don't throw)
if (!process.env.RESEND_API_KEY) {
  console.warn('WARNING: RESEND_API_KEY is not set. Email sending will fail.');
}

export async function sendEmail(
  to: string,
  subject: string,
  html: string,
  text?: string
): Promise<{ success: boolean; messageId?: string; error?: string; logId?: string }> {
  let emailLogId: string | null = null;
  
  try {
    // Check if API key is configured
    if (!process.env.RESEND_API_KEY) {
      const errorMsg = 'RESEND_API_KEY is not configured';
      console.error('[EMAIL]', errorMsg);
      return { success: false, error: errorMsg };
    }

    const resend = getResend();
    if (!resend) {
      const errorMsg = 'Failed to initialize Resend client';
      console.error('[EMAIL]', errorMsg);
      return { success: false, error: errorMsg };
    }

    const fromEmail = process.env.EMAIL_FROM || 'noreply@xmafat.org';
    console.log('[EMAIL] Attempting to send email:', { to, subject, from: fromEmail });

    // Log email attempt
    const emailLog = await prisma.emailLog.create({
      data: {
        to,
        subject,
        status: 'QUEUED',
      },
    });
    emailLogId = emailLog.id;
    console.log('[EMAIL] Email log created:', emailLog.id);

    console.log('[EMAIL] Calling Resend API...');
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to,
      subject,
      html,
      text: text || html.replace(/<[^>]*>/g, ''),
    });

    if (error) {
      const errorMsg = error.message || 'Unknown Resend API error';
      console.error('[EMAIL] Resend API error:', errorMsg, error);
      
      await prisma.emailLog.update({
        where: { id: emailLog.id },
        data: {
          status: 'FAILED',
          error: errorMsg,
        },
      });
      
      return { 
        success: false, 
        error: errorMsg,
        logId: emailLog.id,
      };
    }

    console.log('[EMAIL] Email sent successfully:', { messageId: data?.id, to });

    await prisma.emailLog.update({
      where: { id: emailLog.id },
      data: {
        status: 'SENT',
        sentAt: new Date(),
      },
    });

    return { 
      success: true, 
      messageId: data?.id,
      logId: emailLog.id,
    };
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    console.error('[EMAIL] Exception during email send:', errorMsg, error);
    
    // Try to update the email log if it was created
    if (emailLogId) {
      try {
        await prisma.emailLog.update({
          where: { id: emailLogId },
          data: {
            status: 'FAILED',
            error: errorMsg,
          },
        });
      } catch (logError) {
        console.error('[EMAIL] Failed to update email log:', logError);
      }
    }
    
    return {
      success: false,
      error: errorMsg,
      logId: emailLogId || undefined,
    };
  }
}

export async function sendPasswordSetupEmail(email: string, name: string, token: string) {
  const setupUrl = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/auth/setup-password?token=${token}&email=${encodeURIComponent(email)}`;
  
  const html = `
    <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <h1 style="color: #0d59f2;">ברוך הבא לעמותת Xmafat!</h1>
      <p>שלום ${name},</p>
      <p>בקשתך לחברות בעמותה אושרה! כדי להתחיל להשתמש בפלטפורמה, אנא הגדר את הסיסמה שלך.</p>
      <p style="margin: 30px 0;">
        <a href="${setupUrl}" style="background-color: #0d59f2; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; display: inline-block;">
          הגדר סיסמה
        </a>
      </p>
      <p style="color: #666; font-size: 14px;">
        הקישור תקף ל-24 שעות בלבד.<br/>
        אם הקישור לא עובד, העתק והדבק את הכתובת הבאה לדפדפן שלך:<br/>
        <span style="word-break: break-all;">${setupUrl}</span>
      </p>
      <p style="margin-top: 30px; color: #666; font-size: 12px;">
        אם לא ביקשת להצטרף לעמותה, אנא התעלם מאימייל זה.
      </p>
    </div>
  `;

  return sendEmail(email, 'הגדר את הסיסמה שלך - Xmafat', html);
}

export async function sendMemberApprovalEmail(email: string, name: string, token: string) {
  // Use password setup email instead of simple approval email
  return sendPasswordSetupEmail(email, name, token);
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

export async function sendContactFormNotification(
  name: string,
  email: string,
  subject: string | null,
  message: string
) {
  const adminEmail = process.env.CONTACT_EMAIL || 'info@xmafat.org';
  const subjectLine = subject 
    ? `הודעה חדשה מצור קשר: ${subject}`
    : 'הודעה חדשה מצור קשר';
  
  const html = `
    <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
      <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h1 style="color: #0d59f2; margin-bottom: 20px; font-size: 24px;">הודעה חדשה מצור קשר</h1>
        
        <div style="margin-bottom: 20px; padding: 15px; background-color: #f9f9f9; border-right: 4px solid #0d59f2; border-radius: 4px;">
          <p style="margin: 0; color: #666; font-size: 14px; margin-bottom: 5px;"><strong>שם:</strong></p>
          <p style="margin: 0; color: #333; font-size: 16px;">${name}</p>
        </div>
        
        <div style="margin-bottom: 20px; padding: 15px; background-color: #f9f9f9; border-right: 4px solid #0d59f2; border-radius: 4px;">
          <p style="margin: 0; color: #666; font-size: 14px; margin-bottom: 5px;"><strong>אימייל:</strong></p>
          <p style="margin: 0; color: #333; font-size: 16px;"><a href="mailto:${email}" style="color: #0d59f2; text-decoration: none;">${email}</a></p>
        </div>
        
        ${subject ? `
        <div style="margin-bottom: 20px; padding: 15px; background-color: #f9f9f9; border-right: 4px solid #0d59f2; border-radius: 4px;">
          <p style="margin: 0; color: #666; font-size: 14px; margin-bottom: 5px;"><strong>נושא:</strong></p>
          <p style="margin: 0; color: #333; font-size: 16px;">${subject}</p>
        </div>
        ` : ''}
        
        <div style="margin-bottom: 20px; padding: 15px; background-color: #f9f9f9; border-right: 4px solid #0d59f2; border-radius: 4px;">
          <p style="margin: 0; color: #666; font-size: 14px; margin-bottom: 10px;"><strong>הודעה:</strong></p>
          <p style="margin: 0; color: #333; font-size: 16px; white-space: pre-wrap; line-height: 1.6;">${message}</p>
        </div>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
          <p style="margin: 0; color: #999; font-size: 12px;">
            הודעה זו נשלחה דרך טופס צור קשר באתר Xmafat Foundation
          </p>
        </div>
      </div>
    </div>
  `;

  const text = `
הודעה חדשה מצור קשר

שם: ${name}
אימייל: ${email}
${subject ? `נושא: ${subject}\n` : ''}
הודעה:
${message}

---
הודעה זו נשלחה דרך טופס צור קשר באתר Xmafat Foundation
  `.trim();

  return sendEmail(adminEmail, subjectLine, html, text);
}

export async function sendContactFormAutoReply(email: string, name: string) {
  const html = `
    <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
      <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h1 style="color: #0d59f2; margin-bottom: 20px; font-size: 24px;">תודה שפנית אלינו</h1>
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin-bottom: 16px;">שלום ${name},</p>
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin-bottom: 16px;">
          קיבלנו את פנייתך דרך טופס צור קשר באתר עמותת XMAFAT. ההודעה שלך הגיעה אלינו ונחזור אליך בהקדם האפשרי.
        </p>
        <p style="color: #333; font-size: 16px; line-height: 1.6; margin-bottom: 16px;">
          אין צורך להשיב למייל זה — זהו דוא&quot;ל אוטומטי מכתובת שאינה מקבלת תשובות.
        </p>
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e0e0e0;">
          <p style="margin: 0; color: #999; font-size: 12px;">
            בברכה,<br />
            צוות עמותת XMAFAT
          </p>
        </div>
      </div>
    </div>
  `;

  const text = `
תודה שפנית אלינו

שלום ${name},

קיבלנו את פנייתך דרך טופס צור קשר באתר עמותת XMAFAT. ההודעה שלך הגיעה אלינו ונחזור אליך בהקדם האפשרי.

אין צורך להשיב למייל זה — זהו דוא"ל אוטומטי מכתובת שאינה מקבלת תשובות.

בברכה,
צוות עמותת XMAFAT
  `.trim();

  return sendEmail(email, 'קיבלנו את פנייתך - XMAFAT', html, text);
}
