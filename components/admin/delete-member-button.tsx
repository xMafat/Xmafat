'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface DeleteMemberButtonProps {
  memberId: string;
  memberName: string;
  memberStatus: string;
}

export function DeleteMemberButton({ memberId, memberName, memberStatus }: DeleteMemberButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    const statusText = memberStatus === 'APPROVED' ? 'מאושר' : memberStatus === 'PENDING' ? 'ממתין' : 'נדחה';
    const confirmMessage = `האם אתה בטוח שברצונך למחוק את החבר "${memberName}" (סטטוס: ${statusText})?\n\nפעולה זו תמחק את כל הנתונים הקשורים לחבר זה כולל:\n- חשבון משתמש (אם קיים)\n- הרשמות לאירועים\n- העדפות תקשורת\n\nפעולה זו אינה ניתנת לביטול!`;

    if (!confirm(confirmMessage)) {
      return;
    }

    setIsDeleting(true);

    try {
      const response = await fetch(`/api/admin/members/${memberId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.refresh();
      } else {
        const result = await response.json();
        alert(result.error || 'שגיאה במחיקת חבר');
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
      className="text-red-400 hover:text-red-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors duration-200 text-sm"
      title="מחק חבר"
    >
      {isDeleting ? 'מוחק...' : 'מחיקה'}
    </button>
  );
}
