import Image from 'next/image';
import { ACTIVITY_ITEMS, type ActivityItem } from '@/lib/activity';

function TagBadge({ tag }: { tag: ActivityItem['tag'] }) {
  if (tag === 'xcelerate') {
    return (
      <span className="inline-flex items-center rounded-button bg-electric-blue/20 text-electric-blue border border-electric-blue/40 px-2.5 py-0.5 text-xs font-semibold">
        <span className="text-red-500">X</span>celerate
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-button bg-app-glass text-app-muted border border-app-border px-2.5 py-0.5 text-xs font-semibold">
      כללי
    </span>
  );
}

function ActivityCard({ item }: { item: ActivityItem }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-[min(85vw,320px)] shrink-0 flex-col overflow-hidden rounded-xl border border-app-border bg-app-card shadow-glass transition-all duration-300 hover:border-electric-blue/40 hover:shadow-glow hover:scale-[1.02]"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-app-hero">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="320px"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4 text-right">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <TagBadge tag={item.tag} />
          <span className="text-xs text-app-muted">{item.type}</span>
        </div>
        <h3 className="text-base md:text-lg font-display font-bold text-app-fg leading-snug">
          {item.title}
        </h3>
        <p className="text-sm text-app-muted leading-relaxed line-clamp-3">{item.summary}</p>
        <p className="mt-auto pt-1 text-xs font-medium text-electric-blue">{item.dateLabel}</p>
      </div>
    </a>
  );
}

export function OurActivity() {
  return (
    <section
      className="py-section-mobile md:py-section bg-app-bg text-app-fg border-y border-app-border"
      dir="rtl"
      aria-labelledby="our-activity-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 md:space-y-8">
        <div className="text-center space-y-3">
          <h2
            id="our-activity-heading"
            className="text-h2-mobile md:text-h2 font-display font-bold"
          >
            העשייה שלנו
          </h2>
          <p className="text-body-mobile md:text-body text-app-muted max-w-3xl mx-auto">
            מיטאפים, מפגשים, כנסים וקהילות – גללו להכיר את הפעילות האחרונה של העמותה.
          </p>
        </div>

        <div className="relative">
          <div
            className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5"
            role="list"
            aria-label="גלריית העשייה שלנו"
          >
            {ACTIVITY_ITEMS.map((item) => (
              <div key={item.id} className="snap-start" role="listitem">
                <ActivityCard item={item} />
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-app-muted">
          לעוד עדכונים:{' '}
          <a
            href="https://www.linkedin.com/company/xmafat"
            target="_blank"
            rel="noopener noreferrer"
            className="text-electric-blue hover:underline font-medium"
          >
            XMAFAT בלינקדאין
          </a>
        </p>
      </div>
    </section>
  );
}
