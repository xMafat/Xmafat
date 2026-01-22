import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const reorderSchema = z.object({
  imageIds: z.array(z.string()),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    const body = await req.json();
    const validationResult = reorderSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'נתונים לא תקינים', details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const { imageIds } = validationResult.data;

    // Update order for each image
    await Promise.all(
      imageIds.map((imageId, index) =>
        prisma.galleryImage.update({
          where: { id: imageId },
          data: { order: index },
        })
      )
    );

    return NextResponse.json({ message: 'סדר תמונות עודכן בהצלחה' });
  } catch (error) {
    console.error('Error reordering images:', error);
    return NextResponse.json({ error: 'שגיאה בעדכון סדר תמונות' }, { status: 500 });
  }
}
