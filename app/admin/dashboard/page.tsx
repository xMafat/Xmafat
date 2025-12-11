import { prisma } from '@/lib/prisma';
import Link from 'next/link';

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
  const recentPosts = await prisma.post.count({
    where: {
      isPublished: true,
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
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">דשבורד</h1>

      {/* Statistics */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">סה"כ חברים</h2>
          <p className="text-3xl font-bold">{totalMembers}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">ממתינים לאישור</h2>
          <p className="text-3xl font-bold text-yellow-600">{pendingMembers}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">מאושרים</h2>
          <p className="text-3xl font-bold text-green-600">{approvedMembers}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-600 mb-2">אירועים קרובים</h2>
          <p className="text-3xl font-bold">{upcomingEvents}</p>
        </div>
      </div>

      {/* Pending Members */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">בקשות חברות ממתינות</h2>
          <Link
            href="/admin/members"
            className="text-blue-600 hover:underline"
          >
            צפה בכל →
          </Link>
        </div>
        {pendingMembersList.length > 0 ? (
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
                    תאריך בקשה
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    פעולות
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {pendingMembersList.map((member) => (
                  <tr key={member.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {member.fullName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {member.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(member.createdAt).toLocaleDateString('he-IL')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Link
                        href={`/admin/members/${member.id}`}
                        className="text-blue-600 hover:text-blue-900"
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
          <p className="text-gray-600">אין בקשות ממתינות</p>
        )}
      </div>
    </div>
  );
}

