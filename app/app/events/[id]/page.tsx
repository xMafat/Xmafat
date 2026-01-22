import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { EventRegistrationForm } from '@/components/forms/event-registration';

export const dynamic = 'force-dynamic';

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);

  if (!session) {
    return null;
  }

  const member = await prisma.member.findUnique({
    where: { userId: session.user.id },
  });

  const event = await prisma.event.findUnique({
    where: { id },
    include: {
      registrations: {
        where: {
          memberId: member?.id,
        },
      },
    },
  });

  if (!event) {
    notFound();
  }

  const isRegistered = event.registrations.length > 0;
  const isPast = new Date(event.startDate) < new Date();

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold mb-4">{event.title}</h1>

        {event.description && (
          <div className="prose max-w-none mb-6">
            <p className="text-gray-700 whitespace-pre-line">{event.description}</p>
          </div>
        )}

        <div className="space-y-4 mb-6">
          <div>
            <strong>תאריך התחלה:</strong>{' '}
            {new Date(event.startDate).toLocaleDateString('he-IL', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </div>
          {event.endDate && (
            <div>
              <strong>תאריך סיום:</strong>{' '}
              {new Date(event.endDate).toLocaleDateString('he-IL', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </div>
          )}
          {event.location && (
            <div>
              <strong>מיקום:</strong> {event.location}
            </div>
          )}
          {event.maxRegistrations && (
            <div>
              <strong>מספר מקומות:</strong> {event.maxRegistrations}
            </div>
          )}
        </div>

        {!isPast && member && (
          <div className="mt-8">
            {isRegistered ? (
              <div className="bg-green-50 border-r-4 border-green-600 p-4 rounded">
                <p className="text-green-800 font-semibold">אתה רשום לאירוע זה</p>
              </div>
            ) : (
              <EventRegistrationForm eventId={event.id} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
