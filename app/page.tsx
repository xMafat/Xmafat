import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Hero } from '@/components/ui/hero';
import { Card } from '@/components/ui/card';

// Force dynamic rendering to avoid database connection during build
export const dynamic = 'force-dynamic';

export default async function Home() {
  // Fetch data with error handling
  let recentEvents: any[] = [];
  let recentPosts: any[] = [];

  try {
    recentEvents = await prisma.event.findMany({
      where: { startDate: { gte: new Date() } },
      orderBy: { startDate: 'asc' },
      take: 3,
    });
  } catch (error) {
    console.error('Error fetching events:', error);
    // Continue with empty array
  }

  try {
    recentPosts = await prisma.post.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: 'desc' },
      take: 3,
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    // Continue with empty array
  }

  return (
    <div className="min-h-screen bg-slate-black text-white" dir="rtl">
      {/* Yom Hazikaron Icon */}
      <section className="pt-8 pb-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-center">
          <div className="flex flex-col items-center gap-3">
            <div
              className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden shadow-2xl border-4 border-blue-600"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1711615745585-59213ecfec47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXQlMjBjYW5kbGUlMjBtZW1vcmlhbHxlbnwxfHx8fDE3NzY3MDAxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />
            </div>
            <div className="text-center space-y-1">
              <p className="text-white text-lg md:text-xl font-semibold">יום הזיכרון</p>
              <p className="text-blue-300 text-xs md:text-sm">לחללי מערכות ישראל ונפגעי פעולות האיבה</p>
            </div>
          </div>
        </div>
      </section>

      <Hero
        title="עמותת XMAFAT"
        subtitle="בית לבוגרי ובוגרות מפא״ת – המנהל למחקר ופיתוח אמצעי לחימה ותשתית טכנולוגית במשרד הביטחון. קהילה מקצועית, חדשנית ומחברת."
        primaryCta={{ label: 'הצטרפו אלינו', href: '/membership' }}
        secondaryCta={{ label: 'תמכו בעמותה', href: '/support' }}
      />

      {/* About Section */}
      <section className="py-section-mobile md:py-section bg-slate-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-slide-up">
          <div className="text-center space-y-4">
            <h2 className="text-h2-mobile md:text-h2 font-display font-bold">אודות העמותה</h2>
            <p className="text-body-mobile md:text-body text-silver-gray max-w-4xl mx-auto">
            XMAFAT היא עמותה רשומה בישראל אשר נוסדה בשנת 2024 ומהווה את ארגון בוגרי מפא״ת – המנהל למחקר ופיתוח אמצעי לחימה ותשתית טכנולוגית במשרד הביטחון. 
            </p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-section-mobile md:py-section bg-slate-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Card className="border-2 border-electric-blue/50 shadow-glow hover:border-electric-blue hover:shadow-glow">
            <div className="text-center space-y-4">
              <h2 className="text-h2-mobile md:text-h2 font-display font-bold text-white">חזון העמותה</h2>
              <p className="text-body-mobile md:text-body text-silver-gray max-w-4xl mx-auto">
                להוות פלטפורמה עבור כלל בוגרי ובוגרות מפא"ת לדורותיהם, לפעול עבור הבוגרים, לטפח את ערכי הליבה של חדשנות טכנולוגית, יזמות ומנהיגות, כל זאת בשילובה של תמיכה אזרחית בביטחון המדינה והעצמת צמיחתו של המשק הישראלי.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Goals Section */}
      <section className="py-section-mobile md:py-section bg-slate-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-h2-mobile md:text-h2 font-display font-bold text-white">מטרות העמותה</h2>
            <p className="text-body-mobile md:text-body text-silver-gray max-w-3xl mx-auto">
              חיזוק הקהילה, שימור הידע והרחבת התרומה לחברה.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
            <Card>
              <h3 className="text-h3-mobile md:text-h3 font-bold text-white mb-3">קהילה וחיבור אנושי</h3>
              <p className="text-silver-gray text-body-mobile">
              יצירת מארג קשרים וקהילה חברתית-מקצועית לבוגרי מפא"ת לדורותיהם.
               יצירת קהילות פעילות של בוגרי מפא"ת וסיוע לביצוע מיזמים משותפים בתחום העסקי והחברתי (כגון: יזמות, הייטק, רפואה, משפט, חינוך, ממשל, פיננסים, כלכלת בית, נדל"ן וכו')
              . שימור הקשר והזיקה למפא"ת, למורשתה ולערכיה, והנחלתם לדורות הבאים של הבוגרים.
              </p>
            </Card>
            <Card>
              <h3 className="text-h3-mobile md:text-h3 font-bold text-white mb-3">ידע, חדשנות ומורשת</h3>
              <p className="text-silver-gray text-body-mobile">
                העברת הידע והניסיון שנצברו במפא״ת לאורך השנים, חשיפת עדכונים מהעולם הטכנולוגי-ביטחוני, ושימור
                תרבות הפיתוח.
              </p>
            </Card>
            <Card>
              <h3 className="text-h3-mobile md:text-h3 font-bold text-white mb-3">תמיכה ותרומה לחברה</h3>
              <p className="text-silver-gray text-body-mobile">
              סיוע הדדי לבוגרים בהיבטים מקצועיים וחברתיים - חיפוש משרות, חיפוש עובדים, שיתופי פעולה, מיזמים טכנולוגיים וכדומה.
               מתן במה וחשיפה להישגים, לחדשנות וליזמות של בוגרי מפא"ת.
                טיפוח ערכי הליבה של חדשנות טכנולוגית, יזמות ומנהיגות אצל הבוגרים ובמדינת ישראל.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Events Preview */}
      {recentEvents.length > 0 && (
        <section className="py-section-mobile md:py-section bg-slate-black text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-h2-mobile md:text-h2 font-display font-bold">אירועים קרובים</h2>
              <p className="text-body-mobile md:text-body text-silver-gray">
                הצטרפו לאירועים הקרובים שלנו והישארו מעודכנים.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
              {recentEvents.map((event) => (
                <Card key={event.id} className="bg-white text-slate-black hover:border-electric-blue/20">
                  <h3 className="text-h3-mobile md:text-h3 font-bold mb-2">{event.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {new Date(event.startDate).toLocaleDateString('he-IL')}
                  </p>
                  {event.description && (
                    <p className="text-gray-700 text-body-mobile line-clamp-3">{event.description}</p>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent News Preview */}
      {recentPosts.length > 0 && (
        <section className="py-section-mobile md:py-section bg-slate-black text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-h2-mobile md:text-h2 font-display font-bold">חדשות ועדכונים</h2>
              <p className="text-body-mobile md:text-body text-silver-gray">התעדכנו במאמרים והודעות אחרונות.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
              {recentPosts.map((post) => (
                <Card key={post.id}>
                  <h3 className="text-h3-mobile md:text-h3 font-bold text-white mb-2">{post.title}</h3>
                  {post.excerpt && (
                    <p className="text-silver-gray text-body-mobile mb-3 line-clamp-3">{post.excerpt}</p>
                  )}
                  {post.publishedAt && (
                    <p className="text-sm text-silver-gray/80">
                      {new Date(post.publishedAt).toLocaleDateString('he-IL')}
                    </p>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Association programs */}
      <section className="py-section-mobile md:py-section bg-slate-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-h2-mobile md:text-h2 font-display font-bold text-white">תוכניות העמותה</h2>
          </div>
          <div className="grid md:grid-cols-5 gap-6 animate-fade-in justify-items-stretch">
            <Card className="border-2 border-electric-blue/50 shadow-glow hover:border-electric-blue hover:shadow-glow flex min-h-[160px] md:min-h-[180px] items-start justify-start pt-6">
              <div className="space-y-3 text-center">
                <h3 className="text-h3-mobile md:text-h3 font-bold text-white text-center">
                  <span className="text-red-500">X</span>celerate
                </h3>
                <p className="text-silver-gray text-body-mobile leading-relaxed">
                  קהילת בוגרי מפא"ת הכוללת יזמים, מנהלי קרנות הון סיכון ומי שמעוניין להקים סטאטרטאפ או להצטרף לצוות מייסדים. הקהילה נפגשת לאירועים סגורים כדי לייצר הזדמנויות ייחודיות לבוגרי מפא"ת בשת"פ עם שותפים אסטרטגים
                </p>
              </div>
            </Card>
            <Card className="border-2 border-electric-blue/50 shadow-glow hover:border-electric-blue hover:shadow-glow flex min-h-[160px] md:min-h-[180px] items-start justify-start pt-6">
              <div className="space-y-3 text-center">
                <h3 className="text-h3-mobile md:text-h3 font-bold text-white text-center">
                  <span className="text-red-500">X</span>Ai
                </h3>
                <p className="text-silver-gray text-body-mobile leading-relaxed">
                  קהילת בוגרי מפא"ת בתחום הבינה המלאכותית לקידום שיתופי פעולה, פיתוח פתרונות חדשניים והאצת אימוץ טכנולוגיות AI בתעשייה.
                </p>
              </div>
            </Card>
            <Card className="border-2 border-electric-blue/50 shadow-glow hover:border-electric-blue hover:shadow-glow flex min-h-[160px] md:min-h-[180px] items-start justify-start pt-6">
              <div className="space-y-3 text-center">
                <h3 className="text-h3-mobile md:text-h3 font-bold text-white text-center">
                  <span className="text-red-500">X</span>periance
                </h3>
                <p className="text-silver-gray text-body-mobile leading-relaxed">
                  מנטורינג אישי-מקצועי של בכירים לבכירים ושל בכירים לצעירים, כולם בוגרי מפא"ת
                </p>
              </div>
            </Card>
            <Card className="border-2 border-electric-blue/50 shadow-glow hover:border-electric-blue hover:shadow-glow flex min-h-[160px] md:min-h-[180px] items-start justify-start pt-6">
              <div className="space-y-3 text-center">
                <h3 className="text-h3-mobile md:text-h3 font-bold text-white text-center">
                  <span className="text-red-500">X</span>pend
                </h3>
                <p className="text-silver-gray text-body-mobile leading-relaxed">
                  תכנית לפיתוח מנהיגות לבוגרי מפא"ת מובילים במימון מלא של XMAFAT (מילגה)
                </p>
                <p className="text-silver-gray text-body-mobile leading-relaxed">
                  תכנית דירקטורים בשת"פ עם אוניברסיטת בר אילן
                </p>
                <p className="text-silver-gray text-body-mobile leading-relaxed">
                  הזדמנויות קריירה ייחודיות של בוגרי מפא"ת שמגייסים בוגרי מפא"ת
                </p>
              </div>
            </Card>
            <Card className="border-2 border-electric-blue/50 shadow-glow hover:border-electric-blue hover:shadow-glow flex min-h-[160px] md:min-h-[180px] items-start justify-start pt-6">
              <div className="space-y-3 text-center">
                <h3 className="text-h3-mobile md:text-h3 font-bold text-white text-center">
                  <span className="text-red-500">X</span>SEED
                </h3>
                <p className="text-silver-gray text-body-mobile leading-relaxed">
                  XSEED QUANTUM: תכנית להכשרה ולהנבטת מיזמים בתחום קוונטום בשת"פ עם רשות החדשנות ושותפים אסטרטגים
                </p>
                <p className="text-silver-gray text-body-mobile leading-relaxed">
                  XSEED COMPUTING: תכנית להכשרה ולהנבטת מיזמים בצ'יפים בשת"פ עם רשות החדשנות ושותפים אסטרטגים
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-section-mobile md:py-section bg-gradient-to-r from-deep-navy to-slate-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 animate-slide-up">
          <h2 className="text-h2-mobile md:text-h2 font-display font-bold">רוצה ליצור קשר?</h2>
          <p className="text-body-mobile md:text-body text-silver-gray max-w-2xl mx-auto">
          אנחנו כאן בשבילכם ונשמח לשמוע מכם.
          </p>
          <span className="inline-block rounded-button p-[3px] shadow-[0_0_8px_rgba(239,68,68,0.9),0_0_24px_rgba(239,68,68,0.55),0_0_40px_rgba(239,68,68,0.25)] ring-2 ring-red-500">
            <Link
              href="/contact"
              className="inline-block px-8 py-3 rounded-button bg-electric-blue text-white font-semibold hover:bg-electric-blue/90 hover:shadow-glow hover:scale-105 transition-all duration-300"
            >
              צור קשר
            </Link>
          </span>
        </div>
      </section>
    </div>
  );
}
