import { Fragment } from 'react';

type PartnerLogo = {
  name: string;
  href: string;
  lightSrc: string;
  darkSrc: string;
  width: number;
  height: number;
  className?: string;
};

type PartnerGroup = {
  id: string;
  title: string;
  logos: PartnerLogo[];
};

const STRATEGIC_PARTNERS: PartnerLogo[] = [
  {
    name: 'מפא״ת משרד הביטחון',
    href: 'https://ddrd-mafat.mod.gov.il/he',
    lightSrc: '/sponsors/mafat-logo-dark.svg',
    darkSrc: '/sponsors/mafat-logo.svg',
    width: 140,
    height: 51,
    className: 'h-12 md:h-14 w-auto',
  },
  {
    name: 'רשות החדשנות',
    href: 'https://innovationisrael.org.il/',
    lightSrc: '/sponsors/innovation-authority.png',
    darkSrc: '/sponsors/innovation-authority-white.png',
    width: 200,
    height: 62,
    className: 'h-10 md:h-12 w-auto',
  },
];

const SPONSORS: PartnerLogo[] = [
  {
    name: 'קלע (Kela Technologies)',
    href: 'https://kelasys.com/',
    lightSrc: '/sponsors/kela-logo-dark.svg',
    darkSrc: '/sponsors/kela-logo.svg',
    width: 160,
    height: 50,
    className: 'h-10 md:h-12 w-auto',
  },
  {
    name: 'אורקל (Oracle)',
    href: 'https://www.oracle.com/',
    lightSrc: '/sponsors/oracle.svg',
    darkSrc: '/sponsors/oracle-white.svg',
    width: 140,
    height: 28,
    className: 'h-7 md:h-8 w-auto',
  },
];

const GROUPS: PartnerGroup[] = [
  {
    id: 'strategic-partners',
    title: 'שותפים אסטרטגים',
    logos: STRATEGIC_PARTNERS,
  },
  {
    id: 'sponsors',
    title: 'נותני חסות',
    logos: SPONSORS,
  },
];

function LogoLink({ logo }: { logo: PartnerLogo }) {
  return (
    <a
      href={logo.href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center px-5 md:px-8 py-3 opacity-90 hover:opacity-100 transition-opacity duration-200"
      aria-label={logo.name}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo.lightSrc}
        alt={logo.name}
        width={logo.width}
        height={logo.height}
        className={`${logo.className} dark:hidden object-contain`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo.darkSrc}
        alt=""
        width={logo.width}
        height={logo.height}
        className={`${logo.className} hidden dark:block object-contain`}
        aria-hidden
      />
    </a>
  );
}

function PartnerRow({ group }: { group: PartnerGroup }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
      <div className="flex items-center gap-4 md:gap-6 shrink-0 justify-center md:justify-start">
        <h2
          id={group.id}
          className="text-h3-mobile md:text-h3 font-display font-bold text-app-fg whitespace-nowrap"
        >
          {group.title}
        </h2>
        <div
          className="hidden md:block w-px self-stretch min-h-[4.5rem] bg-app-border"
          aria-hidden
        />
      </div>

      <ul className="flex flex-wrap items-center justify-center md:justify-start flex-1 list-none m-0 p-0">
        {group.logos.map((logo, index) => (
          <Fragment key={logo.name}>
            {index > 0 && (
              <li
                className="hidden md:block w-px h-10 bg-app-border self-center"
                aria-hidden
              />
            )}
            <li className="flex items-center">
              <LogoLink logo={logo} />
            </li>
          </Fragment>
        ))}
      </ul>
    </div>
  );
}

export function Sponsors() {
  return (
    <section
      className="py-section-mobile md:py-section bg-app-bg text-app-fg border-t border-app-border"
      dir="rtl"
      aria-label="שותפים אסטרטגים ונותני חסות"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 md:space-y-14">
        {GROUPS.map((group) => (
          <PartnerRow key={group.id} group={group} />
        ))}
      </div>
    </section>
  );
}
