'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function EventRegistrationForm({ eventId }: { eventId: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch(`/api/app/events/${eventId}/register`, {
        method: 'POST',
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'שגיאה בהרשמה');
      }

      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'שגיאה בהרשמה');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border-r-4 border-red-600 p-4 rounded">
          <p className="text-red-800">{error}</p>
        </div>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-app-fg px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'נרשם...' : 'הירשם לאירוע'}
      </button>
    </form>
  );
}

