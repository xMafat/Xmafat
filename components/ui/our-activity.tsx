import Image from 'next/image';
import { ACTIVITY_ITEMS, type ActivityItem } from '@/lib/activity';
import { SectionHeading } from '@/components/ui/section-heading';

function TagBadge({ tag }: { tag: ActivityItem['tag'] }) {
  if (tag === 'xcelerate') {
    return (
      <span className="inline-flex items-center rounded-button bg-electric-blue/20 text-electric-blue border border-electric-blue/40 px-2.5 py-0.5 text-xs font-semibold">
        <bdi dir="ltr">
          <span className="text-red-500">X</span>celerate
        </bdi>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-button bg-app-glass text-app-muted border border-app-border px-2.5 py-0.5 text-xs font-semibold">
      כללי
    </span>
  );
}

// A card is only clickable when it points to a real, specific destination –
// not the generic association LinkedIn page used as a placeholder.
function hasRealLink(href: string | undefined): href is string {
  if (!href) return false;
  return !href.includes('linkedin.com/company/xmafat');
}

function ActivityCardInner({ item }: { item: ActivityItem }) {
  const linked = hasRealLink(item.href);
  return (
    <>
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
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <span className="text-xs font-medium text-electric-blue">{item.dateLabel}</span>
          {linked && (
            <span className="text-xs font-medium text-electric-blue opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              לפרטים ↗
            </span>
          )}
        </div>
      </div>
    </>
  );
}

function ActivityCard({ item }: { item: ActivityItem }) {
  const baseClass =
    'group flex w-[min(85vw,320px)] shrink-0 flex-col overflow-hidden rounded-xl border border-app-border bg-app-card shadow-glass transition-all duration-300';

  if (hasRealLink(item.href)) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass} hover:border-electric-blue/40 hover:shadow-glow hover:scale-[1.02]`}
      >
        <ActivityCardInner item={item} />
      </a>
    );
  }

  return (
    <div className={baseClass}>
      <ActivityCardInner item={item} />
    </div>
  );
}

export function OurActivity() {
  return (
    <section
      className="py-section-mobile md:py-section bg-app-bg text-app-fg border-y border-app-border"
      dir="rtl"
      aria-labelledby="our-activity-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 md:space-y-10">
        <SectionHeading
          eyebrow="ACTIVITY · על ציר הזמן"
          title={<span id="our-activity-heading">העשייה שלנו</span>}
          subtitle="מיטאפים, מפגשים, כנסים וקהילות – גללו להכיר את הפעילות האחרונה של העמותה."
        />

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
