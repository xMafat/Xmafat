import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function Navigation() {
  const session = await getServerSession(authOptions);

  return (
    <nav className="bg-white shadow-md" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex items-center px-2 py-2 text-xl font-bold">
              Xmafat Foundation
            </Link>
          </div>
          <div className="flex items-center space-x-4 space-x-reverse">
            <Link href="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
              בית
            </Link>
            <Link href="/membership" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
              הצטרפות
            </Link>
            <Link href="/support" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
              תמיכה
            </Link>
            <Link href="/contact" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100">
              צור קשר
            </Link>
            {session ? (
              <Link
                href={session.user.role === 'ADMIN' ? '/admin/dashboard' : '/app/home'}
                className="px-3 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700"
              >
                אזור אישי
              </Link>
            ) : (
              <Link
                href="/login"
                className="px-3 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700"
              >
                התחברות
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

