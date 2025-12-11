import Link from 'next/link';
import { EventForm } from '@/components/admin/event-form';

export default function NewEventPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">יצירת אירוע חדש</h1>
        <Link
          href="/admin/events"
          className="text-blue-600 hover:text-blue-900"
        >
          ← חזרה לרשימת האירועים
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <EventForm />
      </div>
    </div>
  );
}
