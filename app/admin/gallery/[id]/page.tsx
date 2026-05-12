import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { GalleryForm } from '@/components/admin/gallery-form';
import { GalleryImageManager } from '@/components/admin/gallery-image-manager';

export const dynamic = 'force-dynamic';

export default async function EditGalleryPage({
  params,
}: {
  params: { id: string };
}) {
  const gallery = await prisma.gallery.findUnique({
    where: { id: params.id },
    include: {
      images: {
        orderBy: {
          order: 'asc',
        },
      },
    },
  });

  if (!gallery) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">עריכת גלריה: {gallery.title}</h1>
        <Link
          href="/admin/gallery"
          className="text-blue-600 hover:text-blue-900"
        >
          ← חזרה לרשימת הגלריות
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <GalleryForm
          initialData={{
            id: gallery.id,
            title: gallery.title,
            description: gallery.description,
            coverImage: gallery.coverImage,
            isPublic: gallery.isPublic,
          }}
        />
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <GalleryImageManager galleryId={gallery.id} initialImages={gallery.images} />
      </div>
    </div>
  );
}
