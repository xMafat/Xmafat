export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-md rounded-lg p-8">
          <h1 className="text-4xl font-bold mb-8">מדיניות פרטיות</h1>

          <div className="prose prose-lg max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-bold mb-4">הקדמה</h2>
              <p className="text-gray-700">
                עמותת Xmafat מחויבת להגנה על פרטיות המשתמשים. מדיניות זו מסבירה כיצד אנו
                אוספים, משתמשים ומגנים על המידע האישי שלך.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">איסוף מידע</h2>
              <p className="text-gray-700">
                אנו אוספים מידע מינימלי הנדרש לפעילות העמותה:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                <li>שם מלא</li>
                <li>כתובת אימייל</li>
                <li>הצהרת ותק במפא״ת</li>
                <li>הודעה אופציונלית</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">שימוש במידע</h2>
              <p className="text-gray-700">
                המידע משמש למטרות הבאות בלבד:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                <li>אימות זכאות לחברות</li>
                <li>תקשורת עם חברי העמותה</li>
                <li>שליחת עדכונים על אירועים ופעילויות</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">אבטחת מידע</h2>
              <p className="text-gray-700">
                אנו משתמשים בטכנולוגיות הצפנה מתקדמות כדי להגן על המידע שלך. כל הנתונים
                מוצפנים הן בתעבורה והן באחסון.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">זכויותיך</h2>
              <p className="text-gray-700">
                יש לך זכות לבקש:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                <li>גישה למידע האישי שלך</li>
                <li>תיקון מידע שגוי</li>
                <li>מחיקת המידע האישי שלך</li>
                <li>התנגדות לעיבוד המידע</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">יצירת קשר</h2>
              <p className="text-gray-700">
                לשאלות בנוגע למדיניות הפרטיות, אנא צרו קשר דרך{' '}
                <a href="/contact" className="text-blue-600 hover:underline">
                  עמוד צור קשר
                </a>
                .
              </p>
            </section>

            <section>
              <p className="text-sm text-gray-500 mt-8">
                עודכן לאחרונה: {new Date().toLocaleDateString('he-IL')}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

