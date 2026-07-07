import { NextRequest, NextResponse } from 'next/server';
import { rateLimit } from '@/lib/rate-limit';
import { contactSchema } from '@/lib/validation';
import { verifyRecaptcha } from '@/lib/recaptcha';
import { prisma } from '@/lib/prisma';
import { sendContactFormNotification, sendContactFormAutoReply } from '@/lib/email';

export async function POST(req: NextRequest) {
  const startTime = Date.now();
  const requestId = Math.random().toString(36).substring(7);
  
  console.log(`[CONTACT] [${requestId}] POST /api/contact/submit - Request started`);
  console.log(`[CONTACT] [${requestId}] Environment check - DATABASE_URL: ${process.env.DATABASE_URL ? 'SET' : 'NOT SET'}`);
  console.log(`[CONTACT] [${requestId}] Environment check - NODE_ENV: ${process.env.NODE_ENV}`);

  try {
    // Rate limiting
    console.log(`[CONTACT] [${requestId}] Checking rate limit...`);
    const rateLimitResult = rateLimit(req);
    if (!rateLimitResult.allowed) {
      console.log(`[CONTACT] [${requestId}] Rate limit exceeded`);
      return NextResponse.json(
        { error: 'יותר מדי בקשות. אנא נסה שוב מאוחר יותר.' },
        { status: 429 }
      );
    }
    console.log(`[CONTACT] [${requestId}] Rate limit check passed`);

    // Parse request body
    console.log(`[CONTACT] [${requestId}] Parsing request body...`);
    let body;
    try {
      body = await req.json();
      console.log(`[CONTACT] [${requestId}] Request body parsed successfully`);
    } catch (parseError) {
      console.error(`[CONTACT] [${requestId}] Failed to parse request body:`, parseError);
      return NextResponse.json(
        { error: 'שגיאה בפרסור הבקשה' },
        { status: 400 }
      );
    }

    // Validate data
    console.log(`[CONTACT] [${requestId}] Validating form data...`);
    const validationResult = contactSchema.safeParse(body);

    if (!validationResult.success) {
      console.error(`[CONTACT] [${requestId}] Validation failed:`, validationResult.error.errors);
      return NextResponse.json(
        { error: 'נתונים לא תקינים', details: validationResult.error.errors },
        { status: 400 }
      );
    }
    console.log(`[CONTACT] [${requestId}] Validation passed`);

    const { name, email, subject, message, captchaToken } = validationResult.data;

    // Verify reCAPTCHA (skipped automatically if RECAPTCHA_SECRET_KEY is unset)
    console.log(`[CONTACT] [${requestId}] Verifying reCAPTCHA...`);
    const captchaResult = await verifyRecaptcha(captchaToken, 'contact');
    if (!captchaResult.success) {
      console.warn(
        `[CONTACT] [${requestId}] reCAPTCHA verification failed: ${captchaResult.error} (score: ${captchaResult.score ?? 'n/a'})`
      );
      return NextResponse.json(
        { error: 'אימות reCAPTCHA נכשל. אנא נסה שוב.' },
        { status: 400 }
      );
    }
    console.log(
      `[CONTACT] [${requestId}] reCAPTCHA passed${captchaResult.skipped ? ' (skipped — no secret key)' : ` (score: ${captchaResult.score ?? 'n/a'})`}`
    );
    console.log(`[CONTACT] [${requestId}] Form data - name: ${name}, email: ${email}, subject: ${subject || 'none'}, message length: ${message.length}`);

    // Check database connection before attempting write
    console.log(`[CONTACT] [${requestId}] Checking database connection...`);
    try {
      // Test connection with a simple query
      await prisma.$queryRaw`SELECT 1`;
      console.log(`[CONTACT] [${requestId}] Database connection verified`);
    } catch (dbTestError) {
      const dbError = dbTestError instanceof Error ? dbTestError : new Error(String(dbTestError));
      console.error(`[CONTACT] [${requestId}] Database connection test failed:`, {
        message: dbError.message,
        name: dbError.name,
        stack: dbError.stack,
        cause: dbError.cause,
      });
      return NextResponse.json(
        { error: 'שגיאה בחיבור למסד הנתונים. אנא נסה שוב מאוחר יותר.' },
        { status: 503 }
      );
    }

    // Create contact submission
    console.log(`[CONTACT] [${requestId}] Attempting to create contact submission in database...`);
    let submission;
    try {
      submission = await prisma.contactSubmission.create({
        data: {
          name,
          email,
          subject: subject || null,
          message,
        },
      });
      console.log(`[CONTACT] [${requestId}] Contact submission created successfully - ID: ${submission.id}`);
    } catch (dbError) {
      const error = dbError instanceof Error ? dbError : new Error(String(dbError));
      console.error(`[CONTACT] [${requestId}] Database write failed:`, {
        message: error.message,
        name: error.name,
        stack: error.stack,
        code: (error as any).code,
        meta: (error as any).meta,
        cause: error.cause,
      });
      
      // Check for specific Prisma errors
      if ((error as any).code === 'P2002') {
        console.error(`[CONTACT] [${requestId}] Unique constraint violation`);
        return NextResponse.json(
          { error: 'כתובת אימייל זו כבר נשלחה. אנא נסה שוב מאוחר יותר.' },
          { status: 409 }
        );
      }
      
      if ((error as any).code === 'P1001') {
        console.error(`[CONTACT] [${requestId}] Database connection unavailable`);
        return NextResponse.json(
          { error: 'מסד הנתונים לא זמין. אנא נסה שוב מאוחר יותר.' },
          { status: 503 }
        );
      }

      throw error; // Re-throw to be caught by outer catch
    }

    // Send email notification to admin (non-blocking - don't fail if email fails)
    console.log(`[CONTACT] [${requestId}] Attempting to send email notification to admin...`);
    try {
      const emailResult = await sendContactFormNotification(name, email, subject || null, message);
      if (emailResult.success) {
        console.log(`[CONTACT] [${requestId}] Email notification sent successfully - Log ID: ${emailResult.logId}`);
      } else {
        console.warn(`[CONTACT] [${requestId}] Email notification failed (non-critical): ${emailResult.error}`);
      }
    } catch (emailError) {
      // Log but don't fail the request - form submission was successful
      const emailErrorMsg = emailError instanceof Error ? emailError.message : String(emailError);
      console.error(`[CONTACT] [${requestId}] Exception while sending email notification (non-critical):`, emailErrorMsg);
    }

    // Auto-reply to submitter (non-blocking)
    console.log(`[CONTACT] [${requestId}] Attempting to send auto-reply to submitter...`);
    try {
      const autoReplyResult = await sendContactFormAutoReply(email, name);
      if (autoReplyResult.success) {
        console.log(`[CONTACT] [${requestId}] Auto-reply sent successfully - Log ID: ${autoReplyResult.logId}`);
      } else {
        console.warn(`[CONTACT] [${requestId}] Auto-reply failed (non-critical): ${autoReplyResult.error}`);
      }
    } catch (autoReplyError) {
      const autoReplyErrorMsg = autoReplyError instanceof Error ? autoReplyError.message : String(autoReplyError);
      console.error(`[CONTACT] [${requestId}] Exception while sending auto-reply (non-critical):`, autoReplyErrorMsg);
    }

    const duration = Date.now() - startTime;
    console.log(`[CONTACT] [${requestId}] Request completed successfully in ${duration}ms`);

    return NextResponse.json(
      { message: 'ההודעה נשלחה בהצלחה' },
      { status: 201 }
    );
  } catch (error) {
    const duration = Date.now() - startTime;
    const errorObj = error instanceof Error ? error : new Error(String(error));
    
    console.error(`[CONTACT] [${requestId}] Request failed after ${duration}ms:`, {
      message: errorObj.message,
      name: errorObj.name,
      stack: errorObj.stack,
      code: (errorObj as any).code,
      meta: (errorObj as any).meta,
      cause: errorObj.cause,
      // Include Prisma-specific error details
      prismaError: (errorObj as any).code ? {
        code: (errorObj as any).code,
        meta: (errorObj as any).meta,
        clientVersion: (errorObj as any).clientVersion,
      } : null,
    });
    
    return NextResponse.json(
      { error: 'שגיאה בשרת. אנא נסה שוב מאוחר יותר.' },
      { status: 500 }
    );
  }
}

