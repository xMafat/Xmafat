import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { ProfileForm } from '@/components/forms/profile-form';

export default async function MemberProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return null;
  }

  const member = await prisma.member.findUnique({
    where: { userId: session.user.id },
    include: {
      emailPreferences: true,
    },
  });

  if (!member) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8">
        <p className="text-gray-600">לא נמצא מידע חבר</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">פרופיל אישי</h1>

      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6">פרטים אישיים</h2>
        <div className="space-y-4 mb-6">
          <div>
            <strong>שם מלא:</strong> {member.fullName}
          </div>
          <div>
            <strong>אימייל:</strong> {member.email}
          </div>
          <div>
            <strong>סטטוס חברות:</strong>{' '}
            {member.status === 'APPROVED'
              ? 'מאושר'
              : member.status === 'PENDING'
              ? 'ממתין לאישור'
              : 'נדחה'}
          </div>
        </div>

        <ProfileForm member={member} />
      </div>

      {/* Email Preferences */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6">העדפות תקשורת</h2>
        {member.emailPreferences ? (
          <div className="space-y-4">
            <div>
              <strong>קבלת חדשות:</strong>{' '}
              {member.emailPreferences.receiveNews ? 'כן' : 'לא'}
            </div>
            <div>
              <strong>קבלת עדכוני אירועים:</strong>{' '}
              {member.emailPreferences.receiveEvents ? 'כן' : 'לא'}
            </div>
            <div>
              <strong>קבלת עדכונים כלליים:</strong>{' '}
              {member.emailPreferences.receiveUpdates ? 'כן' : 'לא'}
            </div>
          </div>
        ) : (
          <p className="text-gray-600">אין העדפות תקשורת מוגדרות</p>
        )}
      </div>
    </div>
  );
}

