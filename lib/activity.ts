export type ActivityTag = 'xcelerate' | 'general';

export type ActivityItem = {
  id: string;
  title: string;
  summary: string;
  dateLabel: string;
  tag: ActivityTag;
  href: string;
  image: string;
  type: 'מיטאפ' | 'מפגש' | 'כנס' | 'קהילה';
};

export const ACTIVITY_ITEMS: ActivityItem[] = [
  {
    id: 'matchmaking-oct',
    title: 'FIND YOUR CO-FOUNDER',
    summary: 'ערב Matchmaking למילואימניקים שמחפשים שותפים להקמת סטארטאפ – פאנל וחיבורים ממוקדים ב־GUTS.',
    dateLabel: '20.10.2026',
    tag: 'xcelerate',
    href: 'https://luma.com/vmg5yolr',
    image: '/activity/matchmaking.png',
    type: 'מיטאפ',
  },
  {
    id: 'ai-safety',
    title: 'ערב AI Safety',
    summary: 'שולחנות שיח על Alignment, אבטחת מודלים ו־Verification בשיתוף Effective Altruism Israel.',
    dateLabel: '11.10.2026',
    tag: 'xcelerate',
    href: 'https://www.linkedin.com/company/xmafat',
    image: '/activity/ai-safety.png',
    type: 'מפגש',
  },
  {
    id: 'defense-oracle',
    title: 'אירוע ליזמי דיפנס – Oracle',
    summary: 'מפגש ליזמי דיפנס אחרי גיוס ולמנהלים בכירים בחברות דיפנס – במשרדי Oracle בפתח תקווה.',
    dateLabel: '26.10.2026',
    tag: 'xcelerate',
    href: 'https://luma.com/qiofvgm3',
    image: '/activity/defense-oracle.png',
    type: 'מפגש',
  },
  {
    id: 'annual-conference-2026',
    title: 'כנס שנתי XMAFAT 2026',
    summary: 'הכנס השנתי של בוגרי מפא״ת – מפגש קהילה, תוכן ונטוורקינג בקנה מידה שנתי.',
    dateLabel: '10.11.2026',
    tag: 'general',
    href: 'https://luma.com/ui3cwlgc',
    image: '/activity/annual-conference.png',
    type: 'כנס',
  },
  {
    id: 'speaker-itay-shrem',
    title: 'הכר את הדובר – איתי שרם (Kela)',
    summary: 'היכרות עם דובר מפתח בכנס השנתי: CRO של Kela Technologies, בוגר מפא״ת, 81 ותלפיות.',
    dateLabel: 'לקראת הכנס',
    tag: 'general',
    href: 'https://luma.com/ui3cwlgc',
    image: '/activity/speaker-itay-shrem.jpg',
    type: 'כנס',
  },
  {
    id: 'blue-economy',
    title: 'אירוע כלכלה כחולה – חיפה',
    summary: 'ערב על Blue Tech ב־PwC חיפה עם שרון ארליכמן ו־TherMagiX, בשיתוף 7Founders ו־Meitar.',
    dateLabel: '09.09.2026',
    tag: 'xcelerate',
    href: 'https://luma.com/gk0j0gnj',
    image: '/activity/blue-economy.png',
    type: 'מיטאפ',
  },
  {
    id: 'blue-economy-recap',
    title: 'סיכום: כלכלה כחולה בחיפה',
    summary: 'איך נראה אירוע Deep Tech על הים – שיתופי פעולה, קהילה ותובנות מהשטח אחרי המפגש בחיפה.',
    dateLabel: 'ספטמבר 2026',
    tag: 'xcelerate',
    href: 'https://www.linkedin.com/company/xmafat',
    image: '/activity/blue-economy-recap.jpg',
    type: 'מפגש',
  },
  {
    id: 'xcelerate-community',
    title: 'Xcelerate – קהילת היזמים',
    summary: 'הזמנה להצטרף לקהילת היזמות של XMAFAT: יזמים, קרנות ומי שמחפש להקים או להצטרף לסטארטאפ.',
    dateLabel: 'קהילה פעילה',
    tag: 'xcelerate',
    href: 'https://www.linkedin.com/company/xmafat',
    image: '/activity/xcelerate-community.png',
    type: 'קהילה',
  },
];
