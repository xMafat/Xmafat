import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Card } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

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
      <div className="space-y-2">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-white">אירועים</h1>
        <p className="text-silver-gray text-body-mobile">צפה באירועים קרובים ועברו ותכנן את ההשתתפות שלך.</p>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-h3-mobile md:text-h3 font-bold text-white">אירועים קרובים</h2>
        </div>
        {upcomingEvents.length > 0 ? (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => {
              const isRegistered = event.registrations.length > 0;
              return (
                <Card key={event.id} className="flex flex-col gap-3">
                  <h3 className="text-lg font-semibold text-white">{event.title}</h3>
                  {event.description && (
                    <p className="text-silver-gray text-sm line-clamp-3">{event.description}</p>
                  )}
                  <div className="space-y-1 text-sm text-silver-gray">
                    <p>
                      <strong className="text-white">תאריך:</strong>{' '}
                      {new Date(event.startDate).toLocaleDateString('he-IL', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                    {event.location && (
                      <p>
                        <strong className="text-white">מיקום:</strong> {event.location}
                      </p>
                    )}
                    {event.maxRegistrations && (
                      <p>
                        <strong className="text-white">מקומות זמינים:</strong> {event.maxRegistrations}
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/app/events/${event.id}`}
                    className={`inline-block mt-auto px-4 py-2 rounded-button text-sm font-semibold transition-all duration-300 ${
                      isRegistered
                        ? 'bg-green-500 text-white hover:bg-green-600'
                        : 'bg-electric-blue text-white hover:bg-electric-blue/90 hover:shadow-glow'
                    }`}
                  >
                    {isRegistered ? 'נרשמת ✓' : 'פרטים והרשמה'}
                  </Link>
                </Card>
              );
            })}
          </div>
        ) : (
          <p className="text-silver-gray">אין אירועים קרובים</p>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-h3-mobile md:text-h3 font-bold text-white">אירועים קודמים</h2>
        {pastEvents.length > 0 ? (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {pastEvents.map((event) => (
              <Card key={event.id} className="bg-white/5 text-white">
                <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
                <p className="text-sm text-silver-gray mb-3">
                  {new Date(event.startDate).toLocaleDateString('he-IL')}
                </p>
                <Link href={`/app/events/${event.id}`} className="text-electric-blue hover:underline text-sm">
                  צפה בפרטים →
                </Link>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-silver-gray">אין אירועים קודמים</p>
        )}
      </section>
    </div>
  );
}
