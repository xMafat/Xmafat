import type { Metadata } from 'next';
import Image from 'next/image';
import { Card } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'למען המורשת | XMAFAT',
  description: 'המורשת הכבירה של יחידת מפא״ת – סיפורים, ערכים ותרומה לדורות הבאים',
};

const STORIES = [
  {
    id: 'iron-dome',
    title: 'כיפת ברזל – מחזון למגן לאומי',
    image: '/heritage/iron-dome.webp',
    imageAlt: 'מערכת כיפת ברזל – הגנה אווירית',
    caption: 'כיפת ברזל | מערכת הגנה אווירית',
    body: [
      'סיפור כיפת ברזל הוא אחד מסמלי המורשת של מפא״ת: רעיון נועז שהפך למערכת מבצעית המגנה על חיי אדם ועל עומק המדינה.',
      'בשנת 2005 הונחה במפא״ת התשתית לתוכנית, וב־2006 יצא לדרך פיתוח בהיקף מלא יחד עם התעשייה. בשנת 2011 נמסרה המערכת לחיל האוויר והוכרזה כמבצעית – ומאז היא עומדת בלב שכבת ההגנה האווירית של ישראל.',
      'עבור בוגרי מפא״ת, כיפת ברזל מגלמת את הערך המרכזי של היחידה: להפוך חזון טכנולוגי ליכולת ביטחונית שמגינה על אזרחים בזמן אמת.',
    ],
  },
  {
    id: 'ofek-13',
    title: 'אופק 13 – כשישראל נוגעת בחלל',
    image: '/heritage/ofek-launch.webp',
    imageAlt: 'שיגור לוויין אופק 13',
    caption: "שיגור לוויין 'אופק 13' | לוויין צילום ומודיעין",
    body: [
      'במרץ 2023 שוגר בהצלחה הלוויין אופק 13 – הישג של מנהלת החלל במפא״ת, בשיתוף צה״ל והתעשייה האווירית, על גבי משגר שביט.',
      'השיגור חיזק את מעמדה של ישראל כמדינה בעלת יכולות חלל עצמאיות, והדגים שוב את שרשרת הערך שמפא״ת בונה: מחקר, פיתוח, תעשייה ומבצעים – יד ביד.',
      'אופק 13 הוא פרק במורשת ארוכה של עליונות בחלל: דורות של מהנדסים, מדענים ומנהלי תוכניות שהאמינו שהשמיים אינם הגבול.',
    ],
  },
  {
    id: 'shoval',
    title: 'שובל – עיניים בשמיים, יתרון בשטח',
    image: '/heritage/shoval.webp',
    imageAlt: 'כלי טיס מאויש מרחוק שובל',
    caption: 'שובל | כלי טיס מאויש מרחוק',
    body: [
      'כלי הטיס המאוישים מרחוק מסמלים פרק מרכזי במורשת מפא״ת: פיתוח יכולות מודיעין, תצפית ושליטה שמעצימות את צה״ל בלי לסכן צוותים באוויר.',
      'שובל הוא חלק ממסורת ארוכה של פיתוח מערכות בלתי מאוישות – מהמעבדה ועד לשדה – שבה מפא״ת מחברת בין צורך מבצעי, חדשנות הנדסית ותעשייה ישראלית.',
      'הסיפור הזה מזכיר לבוגרים מה באמת נשאר אחרי כל פרויקט: תרבות של אחריות, יצירתיות והבנה עמוקה שהטכנולוגיה קיימת כדי לשרת את הביטחון.',
    ],
  },
  {
    id: 'iron-swords-laser',
    title: 'חרבות ברזל – עידן הלייזר נפתח תחת אש',
    image: '/heritage/laser-defense.webp',
    imageAlt: 'מערכות הגנה אווירית מתקדמות',
    caption: 'מלחמת חרבות ברזל | יירוטי לייזר מבצעיים',
    body: [
      'במהלך מלחמת חרבות ברזל הובילו מפא״ת, חיל האוויר ורפאל תהליך פיתוח מואץ שהביא לראשונה ליירוטים מבצעיים באמצעות מערכות לייזר – עשרות מטרות שסוכלו בזכות פריצות דרך של שנים ביחידת המו״פ במפא״ת ובתעשייה.',
      'המלחמה הפכה את המעבדה לשדה: מערכות שפותחו לאורך זמן נכנסו למעגל מבצעי, לימדו לקחים בזמן אמת, והאיצו את הדרך למערכת הלייזר רבת־העוצמה "אור איתן" – יכולת משלימה לכיפת ברזל, לקלע דוד ולחץ.',
      'זו מורשת חיה של מפא״ת: לא רק לפתח את העתיד – אלא לדעת להביא אותו לשדה הקרב כשהמדינה זקוקה לו ביותר.',
    ],
  },
  {
    id: 'iron-swords-uav',
    title: 'חרבות ברזל – מערך המל״טים בשיא',
    image: '/heritage/rooster-drone.webp',
    imageAlt: 'רחפן ומערכות בלתי מאוישות',
    caption: 'מלחמת חרבות ברזל | מנהלת המל״טים במפא״ת',
    body: [
      'במלחמת חרבות ברזל הגיע מערך המל״טים – באחריות מנהלת המל״טים במפא״ת – לשיא חסר תקדים: שעות טיסה מבצעיות שגדלו פי שישה לעומת השגרה, ותרומה מכרעת למודיעין, לתקיפה ולסיכולים.',
      'המנהלת, הפועלת יחד עם התעשייה הביטחונית ועם צה״ל תחת הסיסמה "טסים מחוץ לקופסה", הוכיחה שהיתרון האיכותי של ישראל בכלי טיס בלתי מאוישים אינו סיסמה – אלא יכולת שמעצבת את שדה הקרב.',
      'עבור בוגרי מפא״ת זה סיפור מורשת של דור המלחמה: חדשנות מהירה, שיתוף פעולה בין גופים, ואחריות אחת – לשמור על עליונות טכנולוגית כשהיא נמדדת בחיי אדם.',
    ],
  },
];

const GALLERY = [
  {
    src: '/heritage/saar.webp',
    alt: "ספינה מדגם סער – יירוט טילים ומשימות הגנה",
    label: "ספינה מדגם 'סער'",
  },
  {
    src: '/heritage/innovation-hub.webp',
    alt: 'מרכז חדשנות ביטחונית-טכנולוגית של מפא״ת',
    label: 'חדשנות ביטחונית',
  },
  {
    src: '/heritage/iron-dome.webp',
    alt: 'כיפת ברזל',
    label: 'כיפת ברזל',
  },
];

export default function HeritagePage() {
  return (
    <div className="min-h-screen bg-app-bg text-app-fg" dir="rtl">
      {/* Hero image band */}
      <section className="relative h-[42vh] min-h-[260px] max-h-[420px] overflow-hidden">
        <Image
          src="/heritage/iron-dome.webp"
          alt="מורשת מפא״ת – כיפת ברזל"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-app-bg via-app-bg/55 to-black/30" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-10 md:pb-14 text-center md:text-right">
            <h1 className="text-h1-mobile md:text-h1 font-display font-bold drop-shadow-lg">למען המורשת</h1>
            <p className="mt-2 text-h3-mobile md:text-h3 font-display font-semibold text-electric-blue">
              המורשת הכבירה של יחידת מפא״ת
            </p>
          </div>
        </div>
      </section>

      <section className="py-section-mobile md:py-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 md:space-y-20">
          <p className="text-body-mobile md:text-body text-app-muted leading-relaxed max-w-4xl mx-auto text-center animate-fade-in">
            עמותת XMAFAT פועלת לשימור הקשר והזיקה למפא״ת, למורשתה ולערכיה, ולהנחלתם לדורות הבאים.
            להלן סיפורי מורשת שמסמלים את רוח היחידה – כולל פרקים ממלחמת חרבות ברזל: חזון, פיתוח והשפעה ביטחונית.
          </p>

          {/* Image strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in">
            {GALLERY.map((item) => (
              <figure key={item.src} className="relative overflow-hidden rounded-xl border border-app-border group">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-3 text-sm text-white">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* 3 heritage stories */}
          <div className="space-y-12 md:space-y-16">
            <h2 className="text-h2-mobile md:text-h2 font-display font-bold text-center">סיפורי מורשת</h2>

            {STORIES.map((story, index) => (
              <article
                key={story.id}
                className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center animate-slide-up ${
                  index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="relative aspect-[16/11] overflow-hidden rounded-xl border border-app-border shadow-glass">
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <Card className="bg-app-card border-app-border h-full" padded>
                  <p className="text-sm text-electric-blue font-medium mb-2">{story.caption}</p>
                  <h3 className="text-h3-mobile md:text-h3 font-display font-bold text-app-fg mb-4">
                    {story.title}
                  </h3>
                  <div className="space-y-3">
                    {story.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)} className="text-app-muted text-body-mobile leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </Card>
              </article>
            ))}
          </div>

          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <p className="text-body-mobile md:text-body text-app-muted leading-relaxed">
              בקהילת XMAFAT אנו ממשיכים את המורשת הזו: מחברים בין דורות של בוגרי מפא״ת, משתפים ידע,
              ומחזקים את הזיקה ליחידה ולערכיה.
            </p>
            <a
              href="https://ddrd-mafat.mod.gov.il/he"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-button border-2 border-electric-blue text-electric-blue font-semibold hover:bg-electric-blue/10 hover:scale-105 transition-all duration-300"
            >
              לאתר מפא״ת הרשמי
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
