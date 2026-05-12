import Link from 'next/link';
import { EventForm } from '@/components/admin/event-form';

export default function NewEventPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">יצירת אירוע חדש</h1>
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
