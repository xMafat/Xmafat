import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Card } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

export default async function MemberNewsPage() {
  const posts = await prisma.post.findMany({
    where: {
      isPublished: true,
    },
    orderBy: {
      publishedAt: 'desc',
    },
  });

  return (
    <div className="space-y-8">
      <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-white">חדשות ועדכונים</h1>

      {posts.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <Link key={post.id} href={`/app/news/${post.id}`} className="block group">
              <Card className="h-full">
                <h2 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-electric-blue transition-colors duration-200">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="text-silver-gray text-sm mb-3 line-clamp-3">{post.excerpt}</p>
                )}
                {post.publishedAt && (
                  <p className="text-xs text-silver-gray/80">
                    {new Date(post.publishedAt).toLocaleDateString('he-IL')}
                  </p>
                )}
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-silver-gray">אין חדשות זמינות</p>
      )}
    </div>
  );
}
