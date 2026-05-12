import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PostForm } from '@/components/admin/post-form';

export const dynamic = 'force-dynamic';

export default async function EditPostPage({
  params,
}: {
  params: { id: string };
}) {
  const post = await prisma.post.findUnique({
    where: { id: params.id },
  });

  if (!post) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">עריכת פוסט: {post.title}</h1>
        <Link
          href="/admin/news"
          className="text-blue-600 hover:text-blue-900"
        >
          ← חזרה לרשימת הפוסטים
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <PostForm
          initialData={{
            id: post.id,
            title: post.title,
            content: post.content,
            excerpt: post.excerpt || undefined,
            imageUrl: post.imageUrl,
            category: post.category || undefined,
            tags: post.tags,
            isPublished: post.isPublished,
            publishedAt: post.publishedAt,
          }}
        />
      </div>
    </div>
  );
}
