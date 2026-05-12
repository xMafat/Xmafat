import { prisma } from '@/lib/prisma';
import { SupportProcessButton } from '@/components/admin/support-process-button';

export const dynamic = 'force-dynamic';

export default async function AdminSupportPage({
  searchParams,
}: {
  searchParams: { type?: string };
}) {
  const typeFilter = searchParams.type;

  const where: any = {};
  if (typeFilter && ['donation', 'sponsorship', 'collaboration'].includes(typeFilter)) {
    where.type = typeFilter;
  }

  const submissions = await prisma.supportSubmission.findMany({
    where,
    orderBy: {
      createdAt: 'desc',
    },
  });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">ניהול תמיכה</h1>
        <div className="flex gap-2">
          <a
            href="/admin/support"
            className={`px-3 py-1 rounded text-sm ${
              !typeFilter
                ? 'bg-blue-600 text-app-fg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            הכל
          </a>
          <a
            href="/admin/support?type=donation"
            className={`px-3 py-1 rounded text-sm ${
              typeFilter === 'donation'
                ? 'bg-blue-600 text-app-fg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            תרומות
          </a>
          <a
            href="/admin/support?type=sponsorship"
            className={`px-3 py-1 rounded text-sm ${
              typeFilter === 'sponsorship'
                ? 'bg-blue-600 text-app-fg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            חסויות
          </a>
          <a
            href="/admin/support?type=collaboration"
            className={`px-3 py-1 rounded text-sm ${
              typeFilter === 'collaboration'
                ? 'bg-blue-600 text-app-fg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            שיתופי פעולה
          </a>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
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
                  סוג
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  תאריך
                </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    הודעה
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    סטטוס
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    פעולות
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {submissions.map((submission) => (
                  <tr key={submission.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {submission.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {submission.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {submission.type === 'donation'
                        ? 'תרומה'
                        : submission.type === 'sponsorship'
                        ? 'חסות'
                        : 'שיתוף פעולה'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(submission.createdAt).toLocaleDateString('he-IL')}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                      {submission.message || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          submission.isProcessed
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {submission.isProcessed ? 'טופל' : 'ממתין'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <SupportProcessButton
                        submissionId={submission.id}
                        isProcessed={submission.isProcessed}
                      />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
