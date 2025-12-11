import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function MemberGalleryPage() {
  const galleries = await prisma.gallery.findMany({
    where: {
      isPublic: true,
    },
    include: {
      images: {
        orderBy: {
          order: 'asc',
        },
        take: 1,
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">גלריה</h1>

      {galleries.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-6">
          {galleries.map((gallery) => (
            <Link
              key={gallery.id}
              href={`/app/gallery/${gallery.id}`}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
            >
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
                  <p className="text-gray-700 line-clamp-2">{gallery.description}</p>
                )}
                <p className="text-sm text-gray-600 mt-2">
                  {gallery.images.length} תמונות
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">אין אלבומים זמינים</p>
      )}
    </div>
  );
}

