import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { ProfileForm } from '@/components/forms/profile-form';
import { Card } from '@/components/ui/card';

export const dynamic = 'force-dynamic';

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
      <Card>
        <p className="text-app-muted">לא נמצא מידע חבר</p>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-h2-mobile md:text-h2 font-display font-bold text-app-fg">פרופיל אישי</h1>

      <Card className="space-y-6">
        <div>
          <h2 className="text-h3-mobile md:text-h3 font-bold text-app-fg mb-4">פרטים אישיים</h2>
          <div className="space-y-3 text-app-muted text-body-mobile">
            <div>
              <strong className="text-app-fg">שם מלא:</strong> {member.fullName}
            </div>
            <div>
              <strong className="text-app-fg">אימייל:</strong> {member.email}
            </div>
            <div>
              <strong className="text-app-fg">סטטוס חברות:</strong>{' '}
              {member.status === 'APPROVED'
                ? 'מאושר'
                : member.status === 'PENDING'
                ? 'ממתין לאישור'
                : 'נדחה'}
            </div>
          </div>
        </div>

        <ProfileForm member={member} />
      </Card>

      <Card>
        <h2 className="text-h3-mobile md:text-h3 font-bold text-app-fg mb-4">העדפות תקשורת</h2>
        {member.emailPreferences ? (
          <div className="space-y-3 text-app-muted text-body-mobile">
            <div>
              <strong className="text-app-fg">קבלת חדשות:</strong> {member.emailPreferences.receiveNews ? 'כן' : 'לא'}
            </div>
            <div>
              <strong className="text-app-fg">קבלת עדכוני אירועים:</strong>{' '}
              {member.emailPreferences.receiveEvents ? 'כן' : 'לא'}
            </div>
            <div>
              <strong className="text-app-fg">קבלת עדכונים כלליים:</strong>{' '}
              {member.emailPreferences.receiveUpdates ? 'כן' : 'לא'}
            </div>
          </div>
        ) : (
          <p className="text-app-muted">אין העדפות תקשורת מוגדרות</p>
        )}
      </Card>
    </div>
  );
}
