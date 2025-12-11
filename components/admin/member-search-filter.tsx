'use client';

import { useState } from 'react';
import { MemberStatus } from '@prisma/client';

interface MemberSearchFilterProps {
  onSearchChange: (search: string) => void;
  onStatusFilterChange: (status: MemberStatus | 'ALL') => void;
  initialStatus?: MemberStatus | 'ALL';
}

export function MemberSearchFilter({
  onSearchChange,
  onStatusFilterChange,
  initialStatus = 'ALL',
}: MemberSearchFilterProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<MemberStatus | 'ALL'>(initialStatus);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    onSearchChange(value);
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value as MemberStatus | 'ALL';
    setStatusFilter(value);
    onStatusFilterChange(value);
  };

  return (
    <div className="flex gap-4 mb-6" dir="rtl">
      <div className="flex-1">
        <input
          type="text"
          placeholder="חפש לפי שם או אימייל..."
          value={search}
          onChange={handleSearchChange}
          className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder-silver-gray/50 focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all duration-300"
          dir="rtl"
        />
      </div>
      <div className="w-48">
        <select
          value={statusFilter}
          onChange={handleStatusChange}
          className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-electric-blue/50 focus:border-electric-blue transition-all duration-300"
          dir="rtl"
        >
          <option value="ALL" className="bg-slate-black">כל הסטטוסים</option>
          <option value="PENDING" className="bg-slate-black">ממתין</option>
          <option value="APPROVED" className="bg-slate-black">מאושר</option>
          <option value="REJECTED" className="bg-slate-black">נדחה</option>
        </select>
      </div>
    </div>
  );
}
