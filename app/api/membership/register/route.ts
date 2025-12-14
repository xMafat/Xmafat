import { NextRequest, NextResponse } from 'next/server';
import { rateLimit } from '@/lib/rate-limit';
import { membershipSchema } from '@/lib/validation';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    // Rate limiting
    const rateLimitResult = rateLimit(req);
    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { error: 'יותר מדי בקשות. אנא נסה שוב מאוחר יותר.' },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await req.json();
    const validationResult = membershipSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'נתונים לא תקינים', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const { fullName, email, selfDeclarationConfirmed, optionalMessage, captchaToken } =
      validationResult.data;

    // Verify CAPTCHA (placeholder - implement with Turnstile/hCaptcha)
    if (!captchaToken || captchaToken === 'placeholder-token') {
      // In production, verify the CAPTCHA token with the service
      // For now, we'll skip this check but log it
      console.warn('CAPTCHA verification not implemented');
    }

    // Check if email already exists in User table (approved member)
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'כתובת אימייל זו כבר רשומה במערכת' },
        { status: 409 }
      );
    }

    // Check if member application already exists
    const existingMember = await prisma.member.findUnique({
      where: { email },
    });

    if (existingMember) {
      return NextResponse.json(
        { error: 'קיימת בקשה רשומה עם כתובת אימייל זו' },
        { status: 409 }
      );
    }

    // Create member application (User account will be created upon approval)
    const member = await prisma.member.create({
      data: {
        fullName,
        email,
        selfDeclarationConfirmed,
        optionalMessage: optionalMessage || null,
        status: 'PENDING',
        consentGiven: true,
        consentDate: new Date(),
      },
    });

    // TODO: Send confirmation email to admin
    // TODO: Send confirmation email to applicant

    return NextResponse.json(
      {
        message: 'הבקשה התקבלה בהצלחה ותיבדק בקרוב',
        memberId: member.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Membership registration error:', error);
    
    // Provide more detailed error information in development
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    const isDev = process.env.NODE_ENV === 'development';
    
    return NextResponse.json(
      { 
        error: 'שגיאה בשרת. אנא נסה שוב מאוחר יותר.',
        ...(isDev && { details: errorMessage })
      },
      { status: 500 }
    );
  }
}

