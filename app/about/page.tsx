import type { Metadata } from 'next';
import Image from 'next/image';
import { TEAM_SECTIONS, type TeamMember } from '@/lib/team';

export const metadata: Metadata = {
  title: 'עלינו | XMAFAT',
  description: 'הכירו את הנהלת עמותת XMAFAT, הוועד המנהל ומובילי התוכניות',
};

function MemberCard({ member }: { member: TeamMember }) {
  const content = (
    <>
      <div className="relative mx-auto h-36 w-36 md:h-40 md:w-40 overflow-hidden rounded-full border-2 border-electric-blue/40 shadow-glow bg-app-card">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="160px"
          className="object-cover object-top"
        />
      </div>
      <div className="space-y-1 pt-1">
        <h3 className="text-lg md:text-xl font-display font-bold text-app-fg">{member.name}</h3>
        <p className="text-sm md:text-body-mobile text-app-muted leading-relaxed">{member.role}</p>
        {member.email && (
          <p className="text-sm text-electric-blue" dir="ltr">
            {member.email}
          </p>
        )}
      </div>
    </>
  );

  if (member.linkedin) {
    return (
      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col items-center text-center gap-4 rounded-xl border border-app-border bg-app-card/60 p-6 transition-all duration-300 hover:border-electric-blue/40 hover:shadow-glow hover:scale-[1.02]"
        aria-label={`${member.name} – פרופיל LinkedIn`}
      >
        {content}
      </a>
    );
  }

  return (
    <div className="flex flex-col items-center text-center gap-4 rounded-xl border border-app-border bg-app-card/60 p-6">
      {content}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-app-bg text-app-fg" dir="rtl">
      <section className="py-section-mobile md:py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-20">
          <div className="text-center space-y-4 animate-fade-in">
            <h1 className="text-h1-mobile md:text-h1 font-display font-bold">עלינו</h1>
            <p className="text-body-mobile md:text-body text-app-muted max-w-3xl mx-auto">
              הכירו את הנהלת עמותת XMAFAT, הוועד המנהל ומובילי התוכניות שמובילים את קהילת בוגרי מפא״ת.
            </p>
          </div>

          {TEAM_SECTIONS.map((section) => (
            <section key={section.id} aria-labelledby={`section-${section.id}`} className="space-y-8">
              <h2
                id={`section-${section.id}`}
                className="text-h2-mobile md:text-h2 font-display font-bold text-center"
              >
                {section.title}
              </h2>
              <div
                className={`grid gap-6 animate-fade-in ${
                  section.members.length === 1
                    ? 'grid-cols-1 max-w-xs mx-auto'
                    : section.members.length === 2
                      ? 'grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                }`}
              >
                {section.members.map((member) => (
                  <MemberCard key={member.id} member={member} />
                ))}
              </div>
            </section>
          ))}

          <section
            aria-labelledby="vision-goals-heading"
            className="border-t border-app-border pt-10 md:pt-12 space-y-6 max-w-4xl mx-auto"
          >
            <h2
              id="vision-goals-heading"
              className="text-xl md:text-2xl font-display font-bold text-center"
            >
              חזון ומטרות
            </h2>

            <div className="rounded-lg border border-electric-blue/40 bg-app-card/60 p-4 md:p-5 space-y-2">
              <h3 className="text-sm font-semibold text-electric-blue">חזון העמותה</h3>
              <p className="text-sm md:text-body-mobile text-app-muted leading-relaxed">
                להוות פלטפורמה עבור כלל בוגרי ובוגרות מפא״ת לדורותיהם, לפעול עבור הבוגרים, לטפח את ערכי
                הליבה של חדשנות טכנולוגית, יזמות ומנהיגות, כל זאת בשילובה של תמיכה אזרחית בביטחון המדינה
                והעצמת צמיחתו של המשק הישראלי.
              </p>
            </div>

            <div className="rounded-lg border border-app-border bg-app-card/60 p-4 md:p-5 space-y-3">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-electric-blue">מטרות העמותה</h3>
                <p className="text-xs text-app-muted">
                  חיזוק הקהילה, שימור הידע והרחבת התרומה לחברה.
                </p>
              </div>
              <ul className="list-disc list-inside text-sm text-app-muted leading-relaxed space-y-1.5">
                <li>יצירת מארג קשרים וקהילה חברתית-מקצועית לבוגרי מפא״ת לדורותיהם.</li>
                <li>
                  סיוע הדדי לבוגרים בהיבטים מקצועיים וחברתיים – חיפוש משרות, חיפוש עובדים, שיתופי פעולה,
                  מיזמים טכנולוגיים וכדומה.
                </li>
                <li>
                  מתן במה וחשיפה להישגים, לחדשנות וליזמות של בוגרי מפא״ת (יזמות, הייטק, רפואה, משפט,
                  חינוך, ממשל, פיננסים ועוד).
                </li>
                <li>יצירת קהילות פעילות של בוגרי מפא״ת וסיוע לביצוע מיזמים משותפים בתחום העסקי והחברתי.</li>
                <li>שימור הקשר והזיקה למפא״ת, למורשתה ולערכיה, והנחלתם לדורות הבאים של הבוגרים.</li>
                <li>טיפוח ערכי הליבה של חדשנות טכנולוגית, יזמות ומנהיגות אצל הבוגרים ובמדינת ישראל.</li>
              </ul>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
