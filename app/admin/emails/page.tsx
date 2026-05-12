import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function EmailDashboardPage() {
  const stats = {
    total: await prisma.emailLog.count(),
    queued: await prisma.emailLog.count({ where: { status: 'QUEUED' } }),
    sent: await prisma.emailLog.count({ where: { status: 'SENT' } }),
    failed: await prisma.emailLog.count({ where: { status: 'FAILED' } }),
  };

  const recentLogs = await prisma.emailLog.findMany({
    take: 10,
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">תקשורת אימייל</h1>
        <Link
          href="/admin/emails/send"
          className="bg-blue-600 text-app-fg px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          שלח אימייל חדש
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">סה"כ אימיילים</h2>
          <p className="text-3xl font-bold">{stats.total}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">בתור</h2>
          <p className="text-3xl font-bold text-yellow-600">{stats.queued}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">נשלחו</h2>
          <p className="text-3xl font-bold text-green-600">{stats.sent}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">נכשלו</h2>
          <p className="text-3xl font-bold text-red-600">{stats.failed}</p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid md:grid-cols-3 gap-6">
        <Link
          href="/admin/emails/send"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-bold mb-2">שלח אימייל</h2>
          <p className="text-gray-600">שלח אימייל לחבר אחד, קבוצה או כל החברים</p>
        </Link>
        <Link
          href="/admin/emails/templates"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-bold mb-2">תבניות אימייל</h2>
          <p className="text-gray-600">נהל תבניות אימייל מוכנות מראש</p>
        </Link>
        <Link
          href="/admin/emails/logs"
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-bold mb-2">לוגים וסטטוס</h2>
          <p className="text-gray-600">צפה בהיסטוריית שליחות וסטטוס</p>
        </Link>
      </div>

      {/* Recent Logs */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">אימיילים אחרונים</h2>
          <Link
            href="/admin/emails/logs"
            className="text-blue-600 hover:underline"
          >
            צפה בכל →
          </Link>
        </div>
        {recentLogs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    נמען
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    נושא
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    סטטוס
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    תאריך
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {log.to}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {log.subject}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          log.status === 'SENT'
                            ? 'bg-green-100 text-green-800'
                            : log.status === 'FAILED'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {log.status === 'SENT'
                          ? 'נשלח'
                          : log.status === 'FAILED'
                          ? 'נכשל'
                          : 'בתור'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(log.createdAt).toLocaleDateString('he-IL')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600">אין אימיילים</p>
        )}
      </div>
    </div>
  );
}
