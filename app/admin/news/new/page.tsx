import Link from 'next/link';
import { PostForm } from '@/components/admin/post-form';

export default function NewPostPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">יצירת פוסט חדש</h1>
        <Link
          href="/admin/news"
          className="text-blue-600 hover:text-blue-900"
        >
          ← חזרה לרשימת הפוסטים
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <PostForm />
      </div>
    </div>
  );
}
