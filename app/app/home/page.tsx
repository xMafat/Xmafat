import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function MemberHomePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return null;
  }

  // Get member info
  const member = await prisma.member.findUnique({
    where: { userId: session.user.id },
  });

  // Get upcoming events
  const upcomingEvents = await prisma.event.findMany({
    where: {
      startDate: {
        gte: new Date(),
      },
    },
    orderBy: {
      startDate: 'asc',
    },
    take: 5,
  });

  // Get recent news
  const recentNews = await prisma.post.findMany({
    where: {
      isPublished: true,
    },
    orderBy: {
      publishedAt: 'desc',
    },
    take: 5,
  });

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold mb-4">
          ברוך הבא, {member?.fullName || session.user.name || 'חבר/ה'}!
        </h1>
        <p className="text-gray-700">
          זהו האזור האישי שלך. כאן תוכל לראות עדכונים, להירשם לאירועים ולגשת לכל המידע
          הרלוונטי.
        </p>
        {member?.status === 'PENDING' && (
          <div className="mt-4 bg-yellow-50 border-r-4 border-yellow-600 p-4 rounded">
            <p className="text-yellow-800">
              בקשתך לחברות נמצאת בתהליך בדיקה. תקבל עדכון ברגע שהבקשה תאושר.
            </p>
          </div>
        )}
      </div>

      {/* Quick Shortcuts */}
      <div className="grid md:grid-cols-3 gap-6">
        <Link
          href="/app/events"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-bold mb-2">אירועים</h2>
          <p className="text-gray-700">צפה באירועים קרובים והירשם</p>
        </Link>
        <Link
          href="/app/gallery"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-bold mb-2">גלריה</h2>
          <p className="text-gray-700">צפה בתמונות ואלבומים</p>
        </Link>
        <Link
          href="/app/news"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-bold mb-2">חדשות</h2>
          <p className="text-gray-700">עדכונים ופרסומים אחרונים</p>
        </Link>
      </div>

      {/* Latest Updates */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">אירועים קרובים</h2>
          {upcomingEvents.length > 0 ? (
            <ul className="space-y-4">
              {upcomingEvents.map((event) => (
                <li key={event.id} className="border-b pb-4 last:border-b-0">
                  <Link href={`/app/events/${event.id}`} className="hover:text-blue-600">
                    <h3 className="font-semibold">{event.title}</h3>
                    <p className="text-sm text-gray-600">
                      {new Date(event.startDate).toLocaleDateString('he-IL')}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-600">אין אירועים קרובים</p>
          )}
          <Link
            href="/app/events"
            className="mt-4 text-blue-600 hover:underline block"
          >
            צפה בכל האירועים →
          </Link>
        </div>

        {/* Recent News */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">חדשות אחרונות</h2>
          {recentNews.length > 0 ? (
            <ul className="space-y-4">
              {recentNews.map((post) => (
                <li key={post.id} className="border-b pb-4 last:border-b-0">
                  <Link href={`/app/news/${post.id}`} className="hover:text-blue-600">
                    <h3 className="font-semibold">{post.title}</h3>
                    {post.publishedAt && (
                      <p className="text-sm text-gray-600">
                        {new Date(post.publishedAt).toLocaleDateString('he-IL')}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-600">אין חדשות</p>
          )}
          <Link
            href="/app/news"
            className="mt-4 text-blue-600 hover:underline block"
          >
            צפה בכל החדשות →
          </Link>
        </div>
      </div>
    </div>
  );
}

