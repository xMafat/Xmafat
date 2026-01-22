import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Image from 'next/image';

export const dynamic = 'force-dynamic';

export default async function GalleryAlbumPage({ params }: { params: Promise<{ albumId: string }> }) {
  const { albumId } = await params;
  const gallery = await prisma.gallery.findUnique({
    where: { id: albumId },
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
      <div>
        <h1 className="text-3xl font-bold mb-4">{gallery.title}</h1>
        {gallery.description && (
          <p className="text-gray-700">{gallery.description}</p>
        )}
      </div>

      {gallery.images.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-4">
          {gallery.images.map((image) => (
            <div key={image.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={image.url}
                alt={image.alt || gallery.title}
                className="w-full h-64 object-cover"
              />
              {image.caption && (
                <div className="p-4">
                  <p className="text-sm text-gray-700">{image.caption}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">אין תמונות באלבום זה</p>
      )}
    </div>
  );
}
