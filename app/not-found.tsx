import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50" dir="rtl">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">הדף לא נמצא</h2>
        <p className="text-gray-600 mb-8">הדף שחיפשת לא קיים או הועבר.</p>
        <Link
          href="/"
          className="bg-blue-600 text-app-fg px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition inline-block"
        >
          חזרה לעמוד הבית
        </Link>
      </div>
    </div>
  );
}

