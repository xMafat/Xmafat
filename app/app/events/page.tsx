import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function MemberEventsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return null;
  }

  const member = await prisma.member.findUnique({
    where: { userId: session.user.id },
  });

  const now = new Date();

  // Get upcoming events
  const upcomingEvents = await prisma.event.findMany({
    where: {
      startDate: {
        gte: now,
      },
    },
    orderBy: {
      startDate: 'asc',
    },
    include: {
      registrations: {
        where: {
          memberId: member?.id,
        },
      },
    },
  });

  // Get past events
  const pastEvents = await prisma.event.findMany({
    where: {
      startDate: {
        lt: now,
      },
    },
    orderBy: {
      startDate: 'desc',
    },
    take: 10,
    include: {
      registrations: {
        where: {
          memberId: member?.id,
        },
      },
    },
  });

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">אירועים</h1>

      {/* Upcoming Events */}
      <section>
        <h2 className="text-2xl font-bold mb-4">אירועים קרובים</h2>
        {upcomingEvents.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingEvents.map((event) => {
              const isRegistered = event.registrations.length > 0;
              return (
                <div key={event.id} className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  {event.description && (
                    <p className="text-gray-700 mb-4 line-clamp-3">{event.description}</p>
                  )}
                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-gray-600">
                      <strong>תאריך:</strong>{' '}
                      {new Date(event.startDate).toLocaleDateString('he-IL', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                    {event.location && (
                      <p className="text-sm text-gray-600">
                        <strong>מיקום:</strong> {event.location}
                      </p>
                    )}
                    {event.maxRegistrations && (
                      <p className="text-sm text-gray-600">
                        <strong>מקומות זמינים:</strong> {event.maxRegistrations}
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/app/events/${event.id}`}
                    className={`inline-block px-4 py-2 rounded-lg font-semibold ${
                      isRegistered
                        ? 'bg-green-600 text-white'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {isRegistered ? 'נרשמת ✓' : 'פרטים והרשמה'}
                  </Link>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-gray-600">אין אירועים קרובים</p>
        )}
      </section>

      {/* Past Events */}
      <section>
        <h2 className="text-2xl font-bold mb-4">אירועים קודמים</h2>
        {pastEvents.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {pastEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                <p className="text-sm text-gray-600 mb-4">
                  {new Date(event.startDate).toLocaleDateString('he-IL')}
                </p>
                <Link
                  href={`/app/events/${event.id}`}
                  className="text-blue-600 hover:underline"
                >
                  צפה בפרטים →
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">אין אירועים קודמים</p>
        )}
      </section>
    </div>
  );
}

