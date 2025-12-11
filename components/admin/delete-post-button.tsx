'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function DeletePostButton({ postId }: { postId: string }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm('האם אתה בטוח שברצונך למחוק את הפוסט?')) {
      return;
    }

    setIsDeleting(true);

    try {
      const response = await fetch(`/api/admin/posts/${postId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.push('/admin/news');
        router.refresh();
      } else {
        const result = await response.json();
        alert(result.error || 'שגיאה במחיקת פוסט');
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
      className="text-red-600 hover:text-red-900 disabled:text-gray-400"
    >
      {isDeleting ? 'מוחק...' : 'מחיקה'}
    </button>
  );
}
