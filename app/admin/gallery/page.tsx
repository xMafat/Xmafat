import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { DeleteGalleryButton } from '@/components/admin/delete-gallery-button';

export const dynamic = 'force-dynamic';

export default async function AdminGalleryPage() {
  const galleries = await prisma.gallery.findMany({
    include: {
      images: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">ניהול גלריה</h1>
        <Link
          href="/admin/gallery/new"
          className="bg-blue-600 text-app-fg px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          יצירת אלבום חדש
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {galleries.map((gallery) => (
          <div key={gallery.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            {gallery.coverImage && (
              <img
                src={gallery.coverImage}
                alt={gallery.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2">{gallery.title}</h2>
              {gallery.description && (
                <p className="text-gray-700 mb-4 line-clamp-2">{gallery.description}</p>
              )}
              <p className="text-sm text-gray-600 mb-4">{gallery.images.length} תמונות</p>
              <div className="flex gap-2">
                <Link
                  href={`/admin/gallery/${gallery.id}`}
                  className="text-blue-600 hover:text-blue-900 text-sm"
                >
                  עריכה
                </Link>
                <DeleteGalleryButton galleryId={gallery.id} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
