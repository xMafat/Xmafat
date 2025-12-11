import { NextRequest, NextResponse } from 'next/server';
import { rateLimit } from '@/lib/rate-limit';
import { supportSchema } from '@/lib/validation';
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

    const body = await req.json();
    const validationResult = supportSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'נתונים לא תקינים', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const { name, email, type, message } = validationResult.data;

    // Create support submission
    await prisma.supportSubmission.create({
      data: {
        name,
        email,
        type,
        message: message || null,
      },
    });

    // TODO: Send email notification to admin

    return NextResponse.json(
      { message: 'הטופס נשלח בהצלחה' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Support submission error:', error);
    return NextResponse.json(
      { error: 'שגיאה בשרת. אנא נסה שוב מאוחר יותר.' },
      { status: 500 }
    );
  }
}

