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
        </div>
      </section>
    </div>
  );
}
