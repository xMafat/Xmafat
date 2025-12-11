import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function Home() {
  // Fetch recent events and posts for preview
  const recentEvents = await prisma.event.findMany({
    where: {
      startDate: {
        gte: new Date(),
      },
    },
    orderBy: {
      startDate: 'asc',
    },
    take: 3,
  });

  const recentPosts = await prisma.post.findMany({
    where: {
      isPublished: true,
    },
    orderBy: {
      publishedAt: 'desc',
    },
    take: 3,
  });

  return (
    <div className="min-h-screen" dir="rtl">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              עמותת Xmafat
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              בית לבוגרי מפא״ת – מנהלת המחקר, הפיתוח והאמל״ח
            </p>
            <div className="flex justify-center gap-4">
              <Link
                href="/membership"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                הצטרף אלינו
              </Link>
              <Link
                href="/support"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
              >
                תמוך בעמותה
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Foundation Description */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">אודות העמותה</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Xmafat היא עמותת בוגרי מפא״ת – מנהלת המחקר, הפיתוח והאמל״ח של משרד הביטחון,
              שנוסדה כדי לאחד, לחזק ולטפח את קהילת הדורות השונים של אנשי מערך הפיתוח הביטחוני בישראל.
            </p>
          </div>
        </div>
      </section>

      {/* About Xmafat Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">מטרות העמותה</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4">קהילה וחיבור אנושי</h3>
              <p className="text-gray-700">
                יצירת רשת קהילתית חיה ומשמעותית של בוגרים, המשמרת קשרים, מזמנת מפגשים
                ומקדמת שיתופי פעולה מקצועיים ואישיים.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4">ידע, חדשנות ומורשת</h3>
              <p className="text-gray-700">
                העברת הידע והניסיון שנצברו במפא״ת לאורך השנים, חשיפת עדכונים מהעולם
                הטכנולוגי-ביטחוני, ושימור תרבות הפיתוח.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-bold mb-4">תמיכה ותרומה לחברה</h3>
              <p className="text-gray-700">
                עידוד פעילות חברתית, הרצאות ומפגשים, ליווי בוגרים במסלולי צמיחה חדשים,
                ויצירת ערך לקהילה ולחברה הישראלית.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Events Preview */}
      {recentEvents.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8 text-center">אירועים קרובים</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {recentEvents.map((event) => (
                <div key={event.id} className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">
                    {new Date(event.startDate).toLocaleDateString('he-IL')}
                  </p>
                  {event.description && (
                    <p className="text-gray-700 line-clamp-3">{event.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent News Preview */}
      {recentPosts.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-8 text-center">חדשות ועדכונים</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <div key={post.id} className="bg-white p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                  {post.excerpt && (
                    <p className="text-gray-700 line-clamp-3">{post.excerpt}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">רוצה ליצור קשר?</h2>
          <p className="text-xl mb-8">אנחנו כאן לעזור ולענות על כל שאלה</p>
          <Link
            href="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
          >
            צור קשר
          </Link>
        </div>
      </section>
    </div>
  );
}
