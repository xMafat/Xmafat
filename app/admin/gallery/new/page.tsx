import Link from 'next/link';
import { GalleryForm } from '@/components/admin/gallery-form';

export default function NewGalleryPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">יצירת גלריה חדשה</h1>
        <Link
          href="/admin/gallery"
          className="text-blue-600 hover:text-blue-900"
        >
          ← חזרה לרשימת הגלריות
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <GalleryForm />
      </div>
    </div>
  );
}
