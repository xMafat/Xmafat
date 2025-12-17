import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { eventSchema } from '@/lib/validation';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    const event = await prisma.event.findUnique({
      where: { id },
      include: {
        registrations: {
          include: {
            member: true,
          },
        },
      },
    });

    if (!event) {
      return NextResponse.json({ error: 'אירוע לא נמצא' }, { status: 404 });
    }

    return NextResponse.json(event);
  } catch (error) {
    console.error('Error fetching event:', error);
    return NextResponse.json({ error: 'שגיאה בטעינת אירוע' }, { status: 500 });
  }
}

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
    const validationResult = eventSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'נתונים לא תקינים', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    const endDateValue =
      data.endDate && typeof data.endDate === 'string' && data.endDate.length > 0
        ? new Date(data.endDate)
        : null;

    const maxRegistrationsValue =
      typeof data.maxRegistrations === 'number' ? data.maxRegistrations : null;

    const event = await prisma.event.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description || null,
        startDate: new Date(data.startDate),
        endDate: endDateValue,
        location: data.location || null,
        maxRegistrations: maxRegistrationsValue,
        isPublic: data.isPublic !== undefined ? data.isPublic : true,
        imageUrl: data.imageUrl || null,
      },
    });

    return NextResponse.json(event);
  } catch (error) {
    console.error('Error updating event:', error);
    return NextResponse.json({ error: 'שגיאה בעדכון אירוע' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    await prisma.event.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'אירוע נמחק בהצלחה' });
  } catch (error) {
    console.error('Error deleting event:', error);
    return NextResponse.json({ error: 'שגיאה במחיקת אירוע' }, { status: 500 });
  }
}
