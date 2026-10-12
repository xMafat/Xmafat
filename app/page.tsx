import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Hero } from '@/components/ui/hero';
import { Card } from '@/components/ui/card';
import { Sponsors } from '@/components/ui/sponsors';
import { OurActivity } from '@/components/ui/our-activity';
import { SectionHeading } from '@/components/ui/section-heading';

const PROGRAMS = [
  {
    index: '01',
    name: 'Xcelerate',
    paragraphs: [
      'קהילת בוגרי מפא״ת הכוללת יזמים, מנהלי קרנות הון סיכון ומי שמעוניין להקים סטארטאפ או להצטרף לצוות מייסדים. הקהילה נפגשת לאירועים סגורים כדי לייצר הזדמנויות ייחודיות לבוגרי מפא״ת בשיתוף שותפים אסטרטגיים.',
    ],
  },
  {
    index: '02',
    name: 'Xperience',
    paragraphs: [
      'מנטורינג אישי-מקצועי של בכירים לבכירים ושל בכירים לצעירים – כולם בוגרי מפא״ת.',
    ],
  },
  {
    index: '03',
    name: 'Xpend',
    paragraphs: [
      'תכנית לפיתוח מנהיגות לבוגרי מפא״ת מובילים במימון מלא של XMAFAT (מלגה).',
      'תכנית דירקטורים בשיתוף אוניברסיטת בר אילן.',
      'הזדמנויות קריירה ייחודיות של בוגרי מפא״ת שמגייסים בוגרי מפא״ת.',
    ],
  },
  {
    index: '04',
    name: 'XSEED',
    paragraphs: [
      'XSEED QUANTUM: תכנית להכשרה ולהנבטת מיזמים בתחום הקוונטום בשיתוף רשות החדשנות ושותפים אסטרטגיים.',
      'XSEED COMPUTING: תכנית להכשרה ולהנבטת מיזמים בצ׳יפים בשיתוף רשות החדשנות ושותפים אסטרטגיים.',
    ],
  },
];

// Force dynamic rendering to avoid database connection during build
export const dynamic = 'force-dynamic';

function hasDatabaseUrl() {
  const url = process.env.DATABASE_URL;
  return Boolean(url && !url.includes('placeholder@localhost'));
}

export default async function Home() {
  // Fetch data with error handling
  let recentEvents: any[] = [];
  let recentPosts: any[] = [];

  // Skip DB calls when DATABASE_URL is missing (local UI work without Postgres)
  if (hasDatabaseUrl()) {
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
  }

  return (
    <div className="min-h-screen bg-app-bg text-app-fg" dir="rtl">
      <Hero
        eyebrow="ארגון בוגרי מפא״ת · DDR&D ALUMNI"
        title="הקהילה שממשיכה להוביל חדשנות וביטחון"
        subtitle="בית לבוגרי ובוגרות מפא״ת – קהילה מקצועית, חדשנית ומחברת שממשיכה לפעול למען המדינה."
        subtitle2="XMAFAT היא עמותה רשומה בישראל שנוסדה בשנת 2024 ומהווה את ארגון בוגרי מפא״ת – המנהל למחקר ופיתוח אמצעי לחימה ותשתית טכנולוגית במשרד הביטחון."
        affiliation={{
          hint: 'הבוגרים והבוגרות מגיעים מ־',
          label: 'מפא״ת – משרד הביטחון',
          href: 'https://ddrd-mafat.mod.gov.il/he',
        }}
        primaryCta={{ label: 'הצטרפו אלינו', href: '/membership' }}
        secondaryCta={{ label: 'תמכו בעמותה', href: '/support' }}
      />

      <OurActivity />

      {/* Recent Events Preview */}
      {recentEvents.length > 0 && (
        <section className="py-section-mobile md:py-section bg-app-bg text-app-fg" dir="rtl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <SectionHeading
              eyebrow="לוח אירועים"
              title="אירועים קרובים"
              subtitle="הצטרפו לאירועים הקרובים שלנו והישארו מעודכנים."
            />
            <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
              {recentEvents.map((event) => (
                <Card
                  key={event.id}
                  className="hud-corners border-app-border hover:border-electric-blue/40 hover:shadow-glow"
                >
                  <h3 className="text-h3-mobile md:text-h3 font-bold mb-2 text-app-fg">{event.title}</h3>
                  <p className="font-mono-tech text-xs text-electric-blue mb-3">
                    {new Date(event.startDate).toLocaleDateString('he-IL')}
                  </p>
                  {event.description && (
                    <p className="text-app-muted text-body-mobile line-clamp-3">{event.description}</p>
                  )}
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent News Preview */}
      {recentPosts.length > 0 && (
        <section className="py-section-mobile md:py-section bg-app-bg text-app-fg" dir="rtl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <SectionHeading
              eyebrow="עדכונים"
              title="חדשות ועדכונים"
              subtitle="התעדכנו במאמרים והודעות אחרונות."
            />
            <div className="grid md:grid-cols-3 gap-6 animate-fade-in">
              {recentPosts.map((post) => (
                <Card
                  key={post.id}
                  className="hud-corners border-app-border hover:border-electric-blue/40 hover:shadow-glow"
                >
                  <h3 className="text-h3-mobile md:text-h3 font-bold text-app-fg mb-2">{post.title}</h3>
                  {post.excerpt && (
                    <p className="text-app-muted text-body-mobile mb-3 line-clamp-3">{post.excerpt}</p>
                  )}
                  {post.publishedAt && (
                    <p className="font-mono-tech text-xs text-app-muted/80">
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
      <section className="relative overflow-hidden py-section-mobile md:py-section bg-app-bg" dir="rtl">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="PROGRAMS · תוכניות הדגל"
            title="תוכניות העמותה"
            subtitle="מסלולים ייעודיים לבוגרי מפא״ת – מיזמים, מנהיגות ומנטורינג, בשיתוף שותפים אסטרטגיים."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 animate-fade-in">
            {PROGRAMS.map((program) => (
              <article
                key={program.name}
                className="hud-corners group relative flex flex-col overflow-hidden rounded-lg border border-app-border bg-app-card p-6 pt-7 shadow-glass backdrop-blur-glass transition-all duration-300 hover:-translate-y-1 hover:border-electric-blue/50 hover:shadow-glow"
              >
                <span
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-electric-blue/70 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden
                />
                <span className="font-mono-tech text-xs text-app-muted">{program.index}</span>
                <h3
                  dir="ltr"
                  className="mt-1 text-right text-h3-mobile md:text-h3 font-display font-bold text-app-fg"
                >
                  <span className="text-red-500">X</span>
                  {program.name.slice(1)}
                </h3>
                <div className="mt-3 space-y-2">
                  {program.paragraphs.map((p, i) => (
                    <p key={i} className="text-sm text-app-muted leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        className="relative overflow-hidden bg-app-hero text-app-fg py-section-mobile md:py-section"
        dir="rtl"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" aria-hidden />
        <div
          className="pointer-events-none absolute -bottom-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-electric-blue/10 blur-[120px]"
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 text-center sm:px-6 lg:px-8 animate-slide-up">
          <span className="eyebrow text-electric-blue">צרו קשר</span>
          <h2 className="text-h2-mobile md:text-h2 font-display font-bold">
            רוצים להיות חלק מהקהילה?
          </h2>
          <p className="max-w-2xl text-body-mobile md:text-body text-app-muted">
            אנחנו כאן בשבילכם ונשמח לשמוע מכם – שאלות, שיתופי פעולה או הצטרפות.
          </p>
          <Link
            href="/contact"
            className="mt-2 rounded-button bg-electric-blue px-8 py-3.5 font-semibold text-white shadow-glow transition-all duration-300 hover:bg-electric-blue/90 hover:scale-[1.03]"
          >
            צור קשר
          </Link>
        </div>
      </section>

      <Sponsors />
    </div>
  );
}
