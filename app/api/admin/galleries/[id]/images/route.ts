import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const imageSchema = z.object({
  url: z.string().url('כתובת תמונה לא תקינה'),
  alt: z.string().optional(),
  caption: z.string().optional(),
  order: z.number().int().optional(),
});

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

    const body = await req.json();
    const validationResult = imageSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'נתונים לא תקינים', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Get current max order
    const existingImages = await prisma.galleryImage.findMany({
      where: { galleryId: id },
      orderBy: { order: 'desc' },
      take: 1,
    });

    const maxOrder = existingImages[0]?.order ?? -1;

    const image = await prisma.galleryImage.create({
      data: {
        galleryId: id,
        url: data.url,
        alt: data.alt || null,
        caption: data.caption || null,
        order: data.order !== undefined ? data.order : maxOrder + 1,
      },
    });

    return NextResponse.json(image, { status: 201 });
  } catch (error) {
    console.error('Error adding image to gallery:', error);
    return NextResponse.json({ error: 'שגיאה בהוספת תמונה' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const imageId = searchParams.get('imageId');

    if (!imageId) {
      return NextResponse.json({ error: 'ID תמונה חסר' }, { status: 400 });
    }

    await prisma.galleryImage.delete({
      where: { id: imageId },
    });

    return NextResponse.json({ message: 'תמונה נמחקה בהצלחה' });
  } catch (error) {
    console.error('Error deleting image:', error);
    return NextResponse.json({ error: 'שגיאה במחיקת תמונה' }, { status: 500 });
  }
}
