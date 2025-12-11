'use client';

import { useState } from 'react';

export function SupportProcessButton({
  submissionId,
  isProcessed,
}: {
  submissionId: string;
  isProcessed: boolean;
}) {
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggle = async () => {
    setIsUpdating(true);

    try {
      const response = await fetch(`/api/admin/support/${submissionId}/process`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ isProcessed: !isProcessed }),
      });

      if (response.ok) {
        window.location.reload();
      } else {
        const result = await response.json();
        alert(result.error || 'שגיאה בעדכון סטטוס');
      }
    } catch (error) {
      alert('שגיאה בשרת');
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={isUpdating}
      className={`px-3 py-1 rounded text-sm ${
        isProcessed
          ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
          : 'bg-green-100 text-green-800 hover:bg-green-200'
      } disabled:opacity-50`}
    >
      {isUpdating
        ? 'מעדכן...'
        : isProcessed
        ? 'החזר לממתין'
        : 'סמן כטופל'}
    </button>
  );
}
