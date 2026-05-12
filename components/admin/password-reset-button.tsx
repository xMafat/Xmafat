'use client';

import { useState } from 'react';

export function PasswordResetButton({ memberId }: { memberId: string }) {
  const [isResetting, setIsResetting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const handleReset = async () => {
    if (!confirm('האם אתה בטוח שברצונך לאפס את הסיסמה של המשתמש?')) {
      return;
    }

    setIsResetting(true);
    setMessage(null);

    try {
      const response = await fetch(`/api/admin/members/${memberId}/reset-password`, {
        method: 'POST',
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: 'success',
          text: `סיסמה חדשה נשלחה לאימייל: ${data.newPassword || 'נשלח אימייל לאיפוס סיסמה'}`,
        });
      } else {
        setMessage({ type: 'error', text: data.error || 'שגיאה באיפוס סיסמה' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'שגיאה בשרת' });
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div>
      <button
        onClick={handleReset}
        disabled={isResetting}
        className="bg-yellow-600 text-app-fg px-4 py-2 rounded-lg hover:bg-yellow-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {isResetting ? 'מאפס...' : 'אפס סיסמה'}
      </button>
      {message && (
        <div
          className={`mt-2 p-2 rounded ${
            message.type === 'success'
              ? 'bg-green-50 text-green-800'
              : 'bg-red-50 text-red-800'
          }`}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}
