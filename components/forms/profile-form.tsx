'use client';

import { useState } from 'react';
import { Member } from '@prisma/client';

export function ProfileForm({ member }: { member: Member }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    // This would update the profile
    // For now, just show a placeholder
    setTimeout(() => {
      setMessage({ type: 'success', text: 'הפרופיל עודכן בהצלחה' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {message && (
        <div
          className={`p-4 rounded ${
            message.type === 'success'
              ? 'bg-green-50 border-r-4 border-green-600 text-green-800'
              : 'bg-red-50 border-r-4 border-red-600 text-red-800'
          }`}
        >
          {message.text}
        </div>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-app-fg px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'שומר...' : 'עדכן פרופיל'}
      </button>
    </form>
  );
}

