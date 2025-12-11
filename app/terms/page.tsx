export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-md rounded-lg p-8">
          <h1 className="text-4xl font-bold mb-8">תנאי שימוש</h1>

          <div className="prose prose-lg max-w-none space-y-6">
            <section>
              <h2 className="text-2xl font-bold mb-4">הסכמה לתנאים</h2>
              <p className="text-gray-700">
                על ידי שימוש באתר זה, אתה מסכים לתנאי השימוש המפורטים להלן. אם אינך מסכים
                לתנאים אלה, אנא אל תשתמש באתר.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">שימוש באתר</h2>
              <p className="text-gray-700">
                אתה מתחייב להשתמש באתר למטרות חוקיות בלבד ובאופן שלא יפגע בזכויותיהם של אחרים.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">זכאות לחברות</h2>
              <p className="text-gray-700">
                זכאים להצטרף לעמותה כל מי ששירת/ה ושוחרר/ה או פרש/ה ממסגרת מפא״ת לרבות אזרחים
                ששירתו במפא״ת למעלה מ־3 שנים.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">אחריות חברי העמותה</h2>
              <p className="text-gray-700">חברי העמותה מתחייבים:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mr-4">
                <li>לספק מידע נכון ומדויק</li>
                <li>לשמור על סודיות פרטי התחברות</li>
                <li>לכבד את זכויותיהם של חברים אחרים</li>
                <li>לפעול בהתאם לכללי העמותה</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">שינויים בתנאים</h2>
              <p className="text-gray-700">
                אנו שומרים לעצמנו את הזכות לעדכן את תנאי השימוש מעת לעת. שינויים ייכנסו
                לתוקף עם פרסומם באתר.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">יצירת קשר</h2>
              <p className="text-gray-700">
                לשאלות בנוגע לתנאי השימוש, אנא צרו קשר דרך{' '}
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

