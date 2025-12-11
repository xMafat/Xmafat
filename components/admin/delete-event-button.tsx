'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function DeleteEventButton({ eventId }: { eventId: string }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm('האם אתה בטוח שברצונך למחוק את האירוע?')) {
      return;
    }

    setIsDeleting(true);

    try {
      const response = await fetch(`/api/admin/events/${eventId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.push('/admin/events');
        router.refresh();
      } else {
        const result = await response.json();
        alert(result.error || 'שגיאה במחיקת אירוע');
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
