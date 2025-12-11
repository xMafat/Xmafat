'use client';

import { useState } from 'react';
import { MemberStatus } from '@prisma/client';

export function MemberStatusActions({
  memberId,
  currentStatus,
}: {
  memberId: string;
  currentStatus: MemberStatus;
}) {
  const [isUpdating, setIsUpdating] = useState(false);

  const updateStatus = async (newStatus: MemberStatus) => {
    setIsUpdating(true);
    try {
      const response = await fetch(`/api/admin/members/${memberId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        window.location.reload();
      }
    } catch (error) {
      console.error('Error updating status:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="flex gap-2">
      {currentStatus !== 'APPROVED' && (
        <button
          onClick={() => updateStatus('APPROVED')}
          disabled={isUpdating}
          className="text-green-600 hover:text-green-900 disabled:text-gray-400"
        >
          אישור
        </button>
      )}
      {currentStatus !== 'REJECTED' && (
        <button
          onClick={() => updateStatus('REJECTED')}
          disabled={isUpdating}
          className="text-red-600 hover:text-red-900 disabled:text-gray-400"
        >
          דחייה
        </button>
      )}
      {currentStatus !== 'PENDING' && (
        <button
          onClick={() => updateStatus('PENDING')}
          disabled={isUpdating}
          className="text-yellow-600 hover:text-yellow-900 disabled:text-gray-400"
        >
          החזר להמתנה
        </button>
      )}
    </div>
  );
}

