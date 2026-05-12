import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Card } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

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
      <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">גלריה</h1>

      {galleries.length > 0 ? (
        <div className="grid md:grid-cols-3 gap-6">
          {galleries.map((gallery) => (
            <Link key={gallery.id} href={`/app/gallery/${gallery.id}`} className="block group">
              <Card className="overflow-hidden h-full">
                {gallery.coverImage && (
                  <img
                    src={gallery.coverImage}
                    alt={gallery.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <div className="p-6 space-y-2">
                  <h2 className="text-lg font-semibold text-app-fg">{gallery.title}</h2>
                  {gallery.description && (
                    <p className="text-app-muted text-sm line-clamp-2">{gallery.description}</p>
                  )}
                  <p className="text-sm text-app-muted/80">{gallery.images.length} תמונות</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-app-muted">אין אלבומים זמינים</p>
      )}
    </div>
  );
}
