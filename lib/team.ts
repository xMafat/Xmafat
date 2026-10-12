export type TeamMember = {
  id: string;
  name: string;
  role: string;
  image: string;
  linkedin?: string;
  email?: string;
};

export type TeamSection = {
  id: string;
  title: string;
  members: TeamMember[];
};

export const TEAM_SECTIONS: TeamSection[] = [
  {
    id: 'leadership',
    title: 'הנהלה',
    members: [
      {
        id: 'ilana-averkin',
        name: 'אילנה אברקין',
        role: 'מנכ״לית',
        image: '/team/ilana-averkin.jpg',
        linkedin: 'https://www.linkedin.com/in/ilanaaverkin',
      },
    ],
  },
  {
    id: 'board',
    title: 'ועד מנהל',
    members: [
      {
        id: 'itay-varkovitzky',
        name: 'איתי ורקוביצקי',
        role: 'יו״ר ועד מנהל',
        image: '/team/itay-varkovitzky.jpg',
        linkedin: 'https://www.linkedin.com/in/itay-varkovitzky',
      },
      {
        id: 'alon-ben-yehuda',
        name: 'אלון בן יהודה',
        role: 'חבר ועד מנהל, יועץ משפטי',
        image: '/team/alon-ben-yehuda.png',
        linkedin: 'https://www.linkedin.com/in/alon-ben-yehuda',
      },
      {
        id: 'sharon-gil-haimov',
        name: 'שרון גיל חיימוב',
        role: 'חברת ועד מנהל, גזברית',
        image: '/team/sharon-gil-haimov.jpg',
      },
      {
        id: 'georgy-shapira',
        name: 'גאורגי שפירא',
        role: 'חבר ועד מנהל',
        image: '/team/georgy-shapira.jpg',
        linkedin: 'https://www.linkedin.com/in/georgy-shapira',
      },
      {
        id: 'sharon-erlichman',
        name: 'שרון ארליכמן',
        role: 'חבר ועד מנהל',
        image: '/team/sharon-erlichman.jpg',
        linkedin: 'https://www.linkedin.com/in/sharon-erlichman-1b2a5a19',
      },
      {
        id: 'ido-dropivski',
        name: 'עדו דרופיבסקי',
        role: 'חבר ועד מנהל',
        image: '/team/ido-dropivski.jpg',
        linkedin: 'https://www.linkedin.com/in/ido-dropivski-a9363424b',
      },
      {
        id: 'tal-david',
        name: 'טל דוד',
        role: 'חבר ועדת ביקורת',
        image: '/team/tal-david.jpg',
        linkedin: 'https://www.linkedin.com/in/tal-david-5340b423a',
      },
      {
        id: 'chaim-cohen',
        name: 'חיים כהן',
        role: 'חבר ועדת ביקורת, מנהל שיווק',
        image: '/team/chaim-cohen.jpg',
        linkedin: 'https://www.linkedin.com/in/chaim-cohen-06b4bb190',
      },
    ],
  },
  {
    id: 'programs',
    title: 'מובילי תוכניות',
    members: [
      {
        id: 'roi-shikler',
        name: 'רועי שיקלר',
        role: 'מוביל תכנית יזמות',
        image: '/team/roi-shikler.png',
        linkedin: 'https://www.linkedin.com/in/roishikler',
        email: 'xcelerate@xmafat.org',
      },
      {
        id: 'yoav-cabir',
        name: 'יואב כביר',
        role: "מוביל תכנית 'איתן' (מנטורינג)",
        image: '/team/yoav-cabir.jpg',
        linkedin: 'https://www.linkedin.com/in/yoav-cabir-55bb68150',
        email: 'xperiance@xmafat.org',
      },
    ],
  },
];
