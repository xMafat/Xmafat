import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { gallerySchema } from '@/lib/validation';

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

    const gallery = await prisma.gallery.findUnique({
      where: { id },
      include: {
        images: {
          orderBy: {
            order: 'asc',
          },
        },
      },
    });

    if (!gallery) {
      return NextResponse.json({ error: 'גלריה לא נמצאה' }, { status: 404 });
    }

    return NextResponse.json(gallery);
  } catch (error) {
    console.error('Error fetching gallery:', error);
    return NextResponse.json({ error: 'שגיאה בטעינת גלריה' }, { status: 500 });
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
    const validationResult = gallerySchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'נתונים לא תקינים', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    const gallery = await prisma.gallery.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description || null,
        coverImage: data.coverImage || null,
        isPublic: data.isPublic !== undefined ? data.isPublic : true,
      },
    });

    return NextResponse.json(gallery);
  } catch (error) {
    console.error('Error updating gallery:', error);
    return NextResponse.json({ error: 'שגיאה בעדכון גלריה' }, { status: 500 });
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

    await prisma.gallery.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'גלריה נמחקה בהצלחה' });
  } catch (error) {
    console.error('Error deleting gallery:', error);
    return NextResponse.json({ error: 'שגיאה במחיקת גלריה' }, { status: 500 });
  }
}
