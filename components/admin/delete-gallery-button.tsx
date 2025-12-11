'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function DeleteGalleryButton({ galleryId }: { galleryId: string }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm('האם אתה בטוח שברצונך למחוק את הגלריה?')) {
      return;
    }

    setIsDeleting(true);

    try {
      const response = await fetch(`/api/admin/galleries/${galleryId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.push('/admin/gallery');
        router.refresh();
      } else {
        const result = await response.json();
        alert(result.error || 'שגיאה במחיקת גלריה');
      }
    } catch (error) {
      alert('שגיאה בשרת');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="text-red-600 hover:text-red-900 text-sm disabled:text-gray-400"
    >
      {isDeleting ? 'מוחק...' : 'מחיקה'}
    </button>
  );
}
