'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { MemberSearchFilter } from './member-search-filter';
import { MemberList } from './member-list';
import { Member, User } from '@prisma/client';

interface MemberSearchClientProps {
  members: (Member & { user: User | null })[];
}

export function MemberSearchClient({ members }: MemberSearchClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSearch = searchParams.get('search') || '';
  const currentStatus = (searchParams.get('status') || 'ALL') as any;

  const handleSearchChange = (search: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (search) {
      params.set('search', search);
    } else {
      params.delete('search');
    }
    router.push(`/admin/members?${params.toString()}`);
  };

  const handleStatusChange = (status: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (status !== 'ALL') {
      params.set('status', status);
    } else {
      params.delete('status');
    }
    router.push(`/admin/members?${params.toString()}`);
  };

  return (
    <>
      <MemberSearchFilter
        onSearchChange={handleSearchChange}
        onStatusFilterChange={handleStatusChange}
        initialStatus={currentStatus}
      />
      <MemberList members={members} />
    </>
  );
}
