import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-800 text-white" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">עמותת Xmafat</h3>
            <p className="text-gray-300 text-sm">
              עמותת בוגרי מפא״ת - מנהלת המחקר, הפיתוח והאמל״ח של משרד הביטחון
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">קישורים</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-white">
                  מדיניות פרטיות
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-300 hover:text-white">
                  תנאי שימוש
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white">
                  צור קשר
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">יצירת קשר</h3>
            <p className="text-gray-300 text-sm">
              לשאלות והצעות, אנא צרו קשר דרך עמוד צור קשר
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Xmafat Foundation. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  );
}

