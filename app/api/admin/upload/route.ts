import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { uploadImage, uploadVideo } from '@/lib/storage';

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'קובץ לא נמצא' }, { status: 400 });
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'גודל הקובץ חייב להיות קטן מ-5MB' }, { status: 400 });
    }

    // Validate file type
    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');

    if (!isImage && !isVideo) {
      return NextResponse.json({ error: 'קובץ חייב להיות תמונה או וידאו' }, { status: 400 });
    }

    // Convert File to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Upload to Cloudinary
    let result;
    if (isImage) {
      result = await uploadImage(buffer, file.name);
    } else {
      result = await uploadVideo(buffer, file.name);
    }

    return NextResponse.json({ url: result.url, publicId: result.publicId });
  } catch (error) {
    console.error('Error uploading file:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'שגיאה בהעלאת קובץ',
      },
      { status: 500 }
    );
  }
}
