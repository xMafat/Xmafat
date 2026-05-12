import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { EventForm } from '@/components/admin/event-form';

export const dynamic = 'force-dynamic';

export default async function EditEventPage({
  params,
}: {
  params: Promise<{ id: string }> | { id: string };
}) {
  // Next.js can pass `params` as a Promise in some runtimes (e.g. Turbopack/RSC)
  const resolvedParams = await Promise.resolve(params);
  if (!resolvedParams?.id) {
    notFound();
  }

  const event = await prisma.event.findUnique({
    where: { id: resolvedParams.id },
    include: {
      registrations: {
        include: {
          member: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
  });

  if (!event) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">עריכת אירוע: {event.title}</h1>
        <Link
          href="/admin/events"
          className="text-blue-600 hover:text-blue-900"
        >
          ← חזרה לרשימת האירועים
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <EventForm
          initialData={{
            id: event.id,
            title: event.title,
            description: event.description,
            startDate: event.startDate,
            endDate: event.endDate,
            location: event.location,
            maxRegistrations: event.maxRegistrations,
            isPublic: event.isPublic,
            imageUrl: event.imageUrl,
          }}
        />
      </div>

      {/* Participants List */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">רשימת משתתפים ({event.registrations.length})</h2>
          <Link
            href={`/api/admin/events/${event.id}/participants`}
            className="bg-blue-600 text-app-fg px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            ייצא ל-CSV
          </Link>
        </div>
        {event.registrations.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    שם
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    אימייל
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    סטטוס
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    תאריך הרשמה
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {event.registrations.map((registration) => (
                  <tr key={registration.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      <Link
                        href={`/admin/members/${registration.member.id}`}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        {registration.member.fullName}
                      </Link>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {registration.member.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {registration.status}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(registration.createdAt).toLocaleDateString('he-IL')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600">אין משתתפים רשומים</p>
        )}
      </div>
    </div>
  );
}
