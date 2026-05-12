import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  // Get statistics
  const totalMembers = await prisma.member.count();
  const pendingMembers = await prisma.member.count({
    where: { status: 'PENDING' },
  });
  const approvedMembers = await prisma.member.count({
    where: { status: 'APPROVED' },
  });
  const upcomingEvents = await prisma.event.count({
    where: {
      startDate: {
        gte: new Date(),
      },
    },
  });
  const recentPostsCount = await prisma.post.count({
    where: {
      isPublished: true,
    },
  });

  // Get recent published posts
  const recentPosts = await prisma.post.findMany({
    where: {
      isPublished: true,
    },
    take: 5,
    orderBy: {
      publishedAt: 'desc',
    },
    select: {
      id: true,
      title: true,
      publishedAt: true,
    },
  });

  // Get pending members list
  const pendingMembersList = await prisma.member.findMany({
    where: { status: 'PENDING' },
    take: 5,
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="space-y-8 animate-fade-in">
      <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg mb-2">דשבורד</h1>

      {/* Statistics */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-app-glass backdrop-blur-glass rounded-lg shadow-glass border border-app-border p-6 hover:scale-105 hover:border-electric-blue/30 transition-all duration-300 animate-slide-up">
          <h2 className="text-body-mobile md:text-body font-medium text-app-muted mb-2">סה"כ חברים</h2>
          <p className="text-h3-mobile md:text-h3 font-bold text-app-fg">{totalMembers}</p>
        </div>
        <div className="bg-app-glass backdrop-blur-glass rounded-lg shadow-glass border border-app-border p-6 hover:scale-105 hover:border-electric-blue/30 transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-body-mobile md:text-body font-medium text-app-muted mb-2">ממתינים לאישור</h2>
          <p className="text-h3-mobile md:text-h3 font-bold text-gold-accent">{pendingMembers}</p>
        </div>
        <div className="bg-app-glass backdrop-blur-glass rounded-lg shadow-glass border border-app-border p-6 hover:scale-105 hover:border-electric-blue/30 transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-body-mobile md:text-body font-medium text-app-muted mb-2">מאושרים</h2>
          <p className="text-h3-mobile md:text-h3 font-bold text-electric-blue">{approvedMembers}</p>
        </div>
        <div className="bg-app-glass backdrop-blur-glass rounded-lg shadow-glass border border-app-border p-6 hover:scale-105 hover:border-electric-blue/30 transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-body-mobile md:text-body font-medium text-app-muted mb-2">אירועים קרובים</h2>
          <p className="text-h3-mobile md:text-h3 font-bold text-app-fg">{upcomingEvents}</p>
        </div>
        <div className="bg-app-glass backdrop-blur-glass rounded-lg shadow-glass border border-app-border p-6 hover:scale-105 hover:border-electric-blue/30 transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-body-mobile md:text-body font-medium text-app-muted mb-2">פוסטים שפורסמו</h2>
          <p className="text-h3-mobile md:text-h3 font-bold text-app-fg">{recentPostsCount}</p>
        </div>
      </div>

      {/* Pending Members */}
      <div className="bg-app-glass backdrop-blur-glass rounded-lg shadow-glass border border-app-border p-6 animate-slide-up" style={{ animationDelay: '0.5s' }}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-h3-mobile md:text-h3 font-display font-bold text-app-fg">בקשות חברות ממתינות</h2>
          <Link
            href="/admin/members"
            className="text-electric-blue hover:text-electric-blue/80 transition-colors duration-300"
          >
            צפה בכל →
          </Link>
        </div>
        {pendingMembersList.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-app-border">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-app-muted uppercase tracking-wider">
                    שם
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-app-muted uppercase tracking-wider">
                    אימייל
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-app-muted uppercase tracking-wider">
                    תאריך בקשה
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-app-muted uppercase tracking-wider">
                    פעולות
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-app-border">
                {pendingMembersList.map((member) => (
                  <tr key={member.id} className="hover:bg-app-glass transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-app-fg">
                      {member.fullName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-app-muted">
                      {member.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-app-muted">
                      {new Date(member.createdAt).toLocaleDateString('he-IL')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Link
                        href={`/admin/members/${member.id}`}
                        className="text-electric-blue hover:text-electric-blue/80 transition-colors duration-300"
                      >
                        צפה
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-app-muted">אין בקשות ממתינות</p>
        )}
      </div>

      {/* Recent Posts */}
      <div className="bg-app-glass backdrop-blur-glass rounded-lg shadow-glass border border-app-border p-6 animate-slide-up" style={{ animationDelay: '0.6s' }}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-h3-mobile md:text-h3 font-display font-bold text-app-fg">פוסטים אחרונים שפורסמו</h2>
          <Link
            href="/admin/news"
            className="text-electric-blue hover:text-electric-blue/80 transition-colors duration-300"
          >
            צפה בכל →
          </Link>
        </div>
        {recentPosts.length > 0 ? (
          <div className="space-y-3">
            {recentPosts.map((post) => (
              <div key={post.id} className="flex justify-between items-center p-3 bg-app-glass rounded-lg border border-app-border hover:bg-app-glass hover:border-electric-blue/30 transition-all duration-300">
                <div>
                  <Link
                    href={`/admin/news/${post.id}`}
                    className="text-body-mobile md:text-body font-medium text-app-fg hover:text-electric-blue transition-colors duration-300"
                  >
                    {post.title}
                  </Link>
                  {post.publishedAt && (
                    <p className="text-small text-app-muted mt-1">
                      פורסם: {new Date(post.publishedAt).toLocaleDateString('he-IL')}
                    </p>
                  )}
                </div>
                <Link
                  href={`/admin/news/${post.id}`}
                  className="text-electric-blue hover:text-electric-blue/80 text-sm transition-colors duration-300"
                >
                  עריכה →
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-app-muted">אין פוסטים שפורסמו</p>
        )}
      </div>
    </div>
  );
}
