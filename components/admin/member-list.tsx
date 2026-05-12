'use client';

import Link from 'next/link';
import { MemberStatusActions } from './member-status-actions';
import { Member, User } from '@prisma/client';
import { DeleteMemberButton } from './delete-member-button';

interface MemberListProps {
  members: (Member & { user: User | null })[];
}

export function MemberList({ members }: MemberListProps) {
  if (members.length === 0) {
    return (
      <div className="bg-app-glass backdrop-blur-glass rounded-lg shadow-glass border border-app-border p-8 text-center">
        <p className="text-app-muted">לא נמצאו חברים</p>
      </div>
    );
  }

  return (
    <div className="bg-app-glass backdrop-blur-glass rounded-lg shadow-glass border border-app-border overflow-hidden">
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
                סטטוס
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-app-muted uppercase tracking-wider">
                תאריך הרשמה
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-app-muted uppercase tracking-wider">
                פעולות
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-app-border">
            {members.map((member) => (
              <tr key={member.id} className="hover:bg-app-glass transition-colors duration-200">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-app-fg">
                  {member.fullName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-app-muted">
                  {member.email}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      member.status === 'APPROVED'
                        ? 'bg-electric-blue/20 text-electric-blue border border-electric-blue/30'
                        : member.status === 'PENDING'
                        ? 'bg-gold-accent/20 text-gold-accent border border-gold-accent/30'
                        : 'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}
                  >
                    {member.status === 'APPROVED'
                      ? 'מאושר'
                      : member.status === 'PENDING'
                      ? 'ממתין'
                      : 'נדחה'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-app-muted">
                  {new Date(member.createdAt).toLocaleDateString('he-IL')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex gap-2 items-center">
                    <Link
                      href={`/admin/members/${member.id}`}
                      className="text-electric-blue hover:text-electric-blue/80 transition-colors duration-300"
                    >
                      צפה
                    </Link>
                    <MemberStatusActions memberId={member.id} currentStatus={member.status} />
                    <DeleteMemberButton 
                      memberId={member.id} 
                      memberName={member.fullName}
                      memberStatus={member.status}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
