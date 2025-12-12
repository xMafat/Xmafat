import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    const member = await prisma.member.findUnique({
      where: { userId: session.user.id },
    });

    if (!member || member.status !== 'APPROVED') {
      return NextResponse.json(
        { error: 'חברותך לא אושרה' },
        { status: 403 }
      );
    }

    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        registrations: true,
      },
    });

    if (!event) {
      return NextResponse.json({ error: 'אירוע לא נמצא' }, { status: 404 });
    }

    // Check if already registered
    const existingRegistration = await prisma.eventRegistration.findUnique({
      where: {
        eventId_memberId: {
          eventId: id,
          memberId: member.id,
        },
      },
    });

    if (existingRegistration) {
      return NextResponse.json(
        { error: 'אתה כבר רשום לאירוע זה' },
        { status: 409 }
      );
    }

    // Check registration limit
    if (event.maxRegistrations && event.registrations.length >= event.maxRegistrations) {
      return NextResponse.json(
        { error: 'האירוע מלא' },
        { status: 409 }
      );
    }

    // Create registration
    await prisma.eventRegistration.create({
      data: {
        eventId: id,
        memberId: member.id,
        status: 'registered',
      },
    });

    // TODO: Send confirmation email

    return NextResponse.json({ message: 'נרשמת בהצלחה לאירוע' }, { status: 201 });
  } catch (error) {
    console.error('Event registration error:', error);
    return NextResponse.json(
      { error: 'שגיאה בשרת' },
      { status: 500 }
    );
  }
}

