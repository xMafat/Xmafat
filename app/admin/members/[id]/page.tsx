import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MemberStatusActions } from '@/components/admin/member-status-actions';
import { PasswordResetButton } from '@/components/admin/password-reset-button';

export const dynamic = 'force-dynamic';

export default async function MemberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const member = await prisma.member.findUnique({
    where: { id },
    include: {
      user: true,
      eventRegistrations: {
        include: {
          event: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      },
      emailPreferences: true,
    },
  });

  if (!member) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <Link
          href="/admin/members"
          className="text-blue-600 hover:text-blue-900"
        >
          ← חזרה לרשימת החברים
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex justify-between items-start mb-6">
          <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">פרטי חבר: {member.fullName}</h1>
          <MemberStatusActions memberId={member.id} currentStatus={member.status} />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">מידע בסיסי</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm font-medium text-gray-500">שם מלא</dt>
                <dd className="mt-1 text-sm text-gray-900">{member.fullName}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">אימייל</dt>
                <dd className="mt-1 text-sm text-gray-900">{member.email}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">סטטוס</dt>
                <dd className="mt-1">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      member.status === 'APPROVED'
                        ? 'bg-green-100 text-green-800'
                        : member.status === 'PENDING'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {member.status === 'APPROVED'
                      ? 'מאושר'
                      : member.status === 'PENDING'
                      ? 'ממתין'
                      : 'נדחה'}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">תאריך הרשמה</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {new Date(member.createdAt).toLocaleDateString('he-IL', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">תאריך עדכון אחרון</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {new Date(member.updatedAt).toLocaleDateString('he-IL', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">הצהרת ותק</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-sm font-medium text-gray-500">אישור הצהרה</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {member.selfDeclarationConfirmed ? '✓ מאושר' : '✗ לא מאושר'}
                </dd>
              </div>
              {member.optionalMessage && (
                <div>
                  <dt className="text-sm font-medium text-gray-500">הודעה אופציונלית</dt>
                  <dd className="mt-1 text-sm text-gray-900">{member.optionalMessage}</dd>
                </div>
              )}
            </dl>

            <h2 className="text-xl font-semibold mb-4 mt-6">חשבון משתמש</h2>
            {member.user ? (
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">ID משתמש</dt>
                  <dd className="mt-1 text-sm text-gray-900">{member.user.id}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">תאריך יצירת חשבון</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {new Date(member.user.createdAt).toLocaleDateString('he-IL')}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">אימייל מאומת</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {member.user.emailVerified
                      ? new Date(member.user.emailVerified).toLocaleDateString('he-IL')
                      : 'לא מאומת'}
                  </dd>
                </div>
                <div className="mt-4">
                  <PasswordResetButton memberId={member.id} />
                </div>
              </dl>
            ) : (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-800">
                  {member.status === 'PENDING'
                    ? 'חשבון משתמש ייווצר אוטומטית כאשר הבקשה תאושר.'
                    : 'חשבון משתמש לא קיים. אנא אשר את הבקשה כדי ליצור חשבון.'}
                </p>
              </div>
            )}
          </div>
        </div>

        {member.emailPreferences && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">העדפות תקשורת</h2>
            <dl className="grid md:grid-cols-3 gap-4">
              <div>
                <dt className="text-sm font-medium text-gray-500">קבלת חדשות</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {member.emailPreferences.receiveNews ? '✓ כן' : '✗ לא'}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">קבלת אירועים</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {member.emailPreferences.receiveEvents ? '✓ כן' : '✗ לא'}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">קבלת עדכונים</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {member.emailPreferences.receiveUpdates ? '✓ כן' : '✗ לא'}
                </dd>
              </div>
            </dl>
          </div>
        )}

        {member.eventRegistrations.length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-4">הרשמות לאירועים</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      שם האירוע
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      תאריך האירוע
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      סטטוס הרשמה
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      תאריך הרשמה
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {member.eventRegistrations.map((registration) => (
                    <tr key={registration.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        <Link
                          href={`/admin/events/${registration.event.id}`}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          {registration.event.title}
                        </Link>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(registration.event.startDate).toLocaleDateString('he-IL')}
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
          </div>
        )}
      </div>
    </div>
  );
}
