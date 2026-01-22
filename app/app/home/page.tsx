import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Card } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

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
      <Card>
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold mb-3">
          ברוך הבא, {member?.fullName || session.user.name || 'חבר/ה'}!
        </h1>
        <p className="text-silver-gray text-body-mobile">
          זהו האזור האישי שלך. כאן תוכל לראות עדכונים, להירשם לאירועים ולגשת לכל המידע הרלוונטי.
        </p>
        {member?.status === 'PENDING' && (
          <div className="mt-4 bg-yellow-500/10 border border-yellow-500/40 rounded-lg p-4 text-yellow-100 text-sm">
            בקשתך לחברות נמצאת בתהליך בדיקה. תקבל עדכון ברגע שהבקשה תאושר.
          </div>
        )}
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        <Link href="/app/events" className="block">
          <Card className="h-full">
            <h2 className="text-h3-mobile md:text-h3 font-bold text-white mb-2">אירועים</h2>
            <p className="text-silver-gray text-body-mobile">צפה באירועים קרובים והירשם</p>
          </Card>
        </Link>
        <Link href="/app/gallery" className="block">
          <Card className="h-full">
            <h2 className="text-h3-mobile md:text-h3 font-bold text-white mb-2">גלריה</h2>
            <p className="text-silver-gray text-body-mobile">צפה בתמונות ואלבומים</p>
          </Card>
        </Link>
        <Link href="/app/news" className="block">
          <Card className="h-full">
            <h2 className="text-h3-mobile md:text-h3 font-bold text-white mb-2">חדשות</h2>
            <p className="text-silver-gray text-body-mobile">עדכונים ופרסומים אחרונים</p>
          </Card>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-h3-mobile md:text-h3 font-bold text-white">אירועים קרובים</h2>
            <Link href="/app/events" className="text-sm text-electric-blue hover:underline">
              צפה בכל האירועים →
            </Link>
          </div>
          {upcomingEvents.length > 0 ? (
            <ul className="space-y-4">
              {upcomingEvents.map((event) => (
                <li key={event.id} className="pb-3 border-b border-white/10 last:border-b-0">
                  <Link href={`/app/events/${event.id}`} className="block hover:text-electric-blue">
                    <h3 className="font-semibold text-white">{event.title}</h3>
                    <p className="text-sm text-silver-gray">
                      {new Date(event.startDate).toLocaleDateString('he-IL')}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-silver-gray">אין אירועים קרובים</p>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-h3-mobile md:text-h3 font-bold text-white">חדשות אחרונות</h2>
            <Link href="/app/news" className="text-sm text-electric-blue hover:underline">
              צפה בכל החדשות →
            </Link>
          </div>
          {recentNews.length > 0 ? (
            <ul className="space-y-4">
              {recentNews.map((post) => (
                <li key={post.id} className="pb-3 border-b border-white/10 last:border-b-0">
                  <Link href={`/app/news/${post.id}`} className="block hover:text-electric-blue">
                    <h3 className="font-semibold text-white">{post.title}</h3>
                    {post.publishedAt && (
                      <p className="text-sm text-silver-gray">
                        {new Date(post.publishedAt).toLocaleDateString('he-IL')}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-silver-gray">אין חדשות</p>
          )}
        </Card>
      </div>
    </div>
  );
}
