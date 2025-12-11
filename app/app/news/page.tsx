import { prisma } from '@/lib/prisma';
import Link from 'next/link';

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
      <h1 className="text-3xl font-bold">חדשות ועדכונים</h1>

      {posts.length > 0 ? (
        <div className="space-y-6">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/app/news/${post.id}`}
              className="block bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
            >
              <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
              {post.excerpt && (
                <p className="text-gray-700 mb-4 line-clamp-3">{post.excerpt}</p>
              )}
              {post.publishedAt && (
                <p className="text-sm text-gray-600">
                  {new Date(post.publishedAt).toLocaleDateString('he-IL')}
                </p>
              )}
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">אין חדשות זמינות</p>
      )}
    </div>
  );
}

