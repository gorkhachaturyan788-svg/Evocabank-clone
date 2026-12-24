import React from "react";
import { Link } from "react-router-dom";

const COLUMNS = [
  {
    title: "Բանկի մասին",
    links: [
      { label: "Մեր մասին", href: "/about/general" },
      { label: "Կառուցվածք", href: "/about/structure" },
      { label: "Ղեկավարություն", href: "/about/management" },
      { label: "Բաժնետերեր", href: "/about/shareholders" },
      { label: "Հաշվետվություններ", href: "#" },
      { label: "Իրավական ակտեր", href: "#" },
      { label: "Սակագներ", href: "#" },
      { label: "Օտարվող գույք", href: "#" },
      { label: "Կառուցապատողներ", href: "#" },
      { label: "Գործընկեր ավտոսրահներ", href: "#" },
      { label: "Սակագների արխիվ", href: "#" },
    ],
  },
  {
    title: "Օգտակար հղումներ",
    links: [
      {
        label: "Հաճախորդի իրավունքները (Բողոքի ներկայացման կանոններ)",
        href: "/customer-rights",
      },
      {
        label: "Հաճախորդի ռեզիդենտության չափանիշներ",
        href: "/residency-criteria",
      },
      { label: "Կարգավորում", href: "/regulation" },
      { label: "Գաղտնիության քաղաքականություն", href: "#" },
      { label: "Ֆին. հաշտարար", href: "#" },
      { label: "Ֆինանսական հանցագործությունների կանխարգելում", href: "#" },
      { label: "Հղումներ Բանկի քարտապանների համար", href: "#" },
    ],
  },
  {
    title: "Այլ հղումներ",
    links: [
      { label: "EvocaONLINE", href: "#" },
      { label: "Պահատուփեր", href: "#" },
      { label: "Հաճախ տրվող հարցեր", href: "#" },
      { label: "Հայտարարություններ", href: "#" },
      { label: "Dibrary", href: "#" },
      { label: "Բուլլետիններ", href: "#" },
      { label: "Հետադարձ կապ", href: "#" },
      { label: "Կայքի քարտեզ", href: "/map" },
    ],
  },
];

const CONTACT_LINKS = [
  { label: "Բանկի հասցեները և աշխատաժամերը", href: "/map" },
  { label: "Կապ մեզ հետ", href: "#" },
  { label: "+374 10 605555", href: "tel:+37410605555" },
  { label: "8444", href: "tel:8444" },
];

const SOCIALS = [
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.2 2 10 3.7 10 6v2H7.5v3H10v11h4V11h2.7l.4-3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.3 5.8a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 00-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current" aria-hidden="true">
        <path d="M4.5 8.5h3.4V20H4.5V8.5zM6.2 3a2 2 0 110 4 2 2 0 010-4zM10 8.5h3.2v1.6c.5-.9 1.7-1.9 3.5-1.9 3.6 0 4.3 2.4 4.3 5.5V20h-3.4v-5.6c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20H10V8.5z" />
      </svg>
    ),
  },
];

/* Տառատեսակ. Բնօրինակ կայքի տառատեսակը տեղադրեք (@font-face) և անունը գրեք առաջին տեղում */
const FONT =
  "font-['Mardoto','Noto_Sans_Armenian','Segoe_UI',system-ui,sans-serif]";

const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6a0dd6] rounded-sm";

/* Հղում՝ ներքին (react-router) կամ արտաքին/tel */
const FooterLink = ({ href, children, className = "" }) => {
  const cls = `inline-block transition-colors duration-200 ${FOCUS} ${className}`;
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  );
};

const StoreBadge = ({ href, small, big, children }) => (
  <a
    href={href}
    className={`inline-flex h-[38px] items-center gap-2 rounded-lg bg-black px-3 text-white shadow-sm ring-1 ring-black/10 transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${FOCUS}`}
  >
    {children}
    <span className="flex flex-col leading-none">
      <span className="text-[7px] tracking-wide">{small}</span>
      <span className="mt-0.5 text-[14px] font-medium">{big}</span>
    </span>
  </a>
);

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-white" aria-hidden="true">
    <path d="M16.4 12.6c0-2.4 2-3.5 2.1-3.6-1.1-1.700-2.900-1.900-3.500-1.900-1.500-.2-2.900.9-3.700.9-.8 0-1.900-.9-3.200-.8-1.600 0-3.100 1-4 2.400-1.700 3-.4 7.300 1.200 9.700.8 1.200 1.800 2.500 3 2.400 1.200 0 1.700-.8 3.100-.8 1.500 0 1.900.8 3.200.8 1.300 0 2.100-1.200 2.900-2.300.9-1.300 1.300-2.600 1.300-2.700-.1 0-2.400-.9-2.400-3.600zM14 5.400c.7-.8 1.100-1.900 1-3-1 0-2.100.7-2.800 1.500-.6.700-1.200 1.800-1 2.900 1.100.1 2.100-.6 2.800-1.400z" />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
    <path d="M3 2.5l10 9.5L3 21.5z" fill="#00c3ff" />
    <path d="M3 2.5L16.5 9.5 13 12z" fill="#00f076" />
    <path d="M3 21.5l13.5-7L13 12z" fill="#ff3a44" />
    <path d="M16.5 9.5l4 2.5-4 2.5-3.5-2.5z" fill="#ffd500" />
  </svg>
);

export default function Footer({
  logoSrc = "https://online.evoca.am/OnlineBanking/Web/images/bank-logo-login.svg",
  itaSrc = "https://www.evoca.am/img/temp/ita-logo.svg",
  address = ["ք. Երևան, 0010,", "Հանրապետության 44/2"],
  regulator = "Evocabank-ը վերահսկվում է Հայաստանի Հանրապետության Կենտրոնական բանկի կողմից",
  copyright = "1990 - 2026, © ԲՈԼՈՐ ԻՐԱՎՈՒՆՔՆԵՐԸ ՊԱՇՏՊԱՆՎԱԾ ԵՆ",
  appStoreHref = "#",
  googlePlayHref = "#",
  phone = "tel:+37410605555",
}) {
  return (
    <footer className={`relative w-full border-t border-[#ececec] bg-white text-[#222] antialiased ${FONT}`}>
      <div
        className="
          grid grid-cols-1 gap-x-8 gap-y-12 px-6 pb-20 pt-[60px]
          sm:grid-cols-2
          lg:px-12
          xl:grid-cols-[clamp(300px,24vw,457px)_repeat(3,clamp(230px,16.75vw,320px))_1fr]
          xl:pl-[clamp(48px,3.3vw,63px)]
        "
      >
        {/* Լոգո, հասցե, իրավական տեքստ, ITA */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" aria-label="Evocabank" className={`inline-block ${FOCUS}`}>
            <img src={logoSrc} alt="Evocabank" className="h-auto w-[clamp(180px,12vw,230px)]" />
          </Link>

          <address className="mt-[68px] text-[15px] not-italic leading-[24px]">
            {address.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </address>

          <p className="mt-[38px] max-w-[250px] text-[12.5px] font-semibold leading-[24px]">
            {regulator}
          </p>
          <p className="mt-1 max-w-[270px] text-[11px] leading-[24px] text-[#6f6f6f]">
            {copyright}
          </p>

          <img
            src={itaSrc}
            alt="International Technical Alliance"
            className="mt-4 h-auto w-[clamp(140px,8.9vw,170px)] opacity-90"
            loading="lazy"
          />
        </div>

        {/* Հղումների սյունակներ */}
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="max-w-[270px] pr-2">
            <h3 className="text-[18px] font-medium leading-[28px]">{col.title}</h3>
            <ul className="mt-[22px] space-y-[24px]">
              {col.links.map((l) => (
                <li key={l.label} className="text-[15px] leading-[24px]">
                  <FooterLink
                    href={l.href}
                    className="bg-gradient-to-r from-[#6a0dd6] to-[#6a0dd6] bg-[length:0%_1px] bg-left-bottom bg-no-repeat hover:bg-[length:100%_1px] hover:text-[#6a0dd6] [transition:background-size_.3s,color_.2s]"
                  >
                    {l.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Սոցցանցեր, հավելվածներ, կոնտակտներ */}
        <div>
          <ul className="flex items-center gap-[26px] pt-[3px] text-[#b5b5b5]">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  aria-label={s.name}
                  className={`block transition duration-200 hover:-translate-y-0.5 hover:text-[#6a0dd6] ${FOCUS}`}
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-[34px] flex flex-wrap gap-3">
            <StoreBadge href={appStoreHref} small="Download on the" big="App Store">
              <AppleIcon />
            </StoreBadge>
            <StoreBadge href={googlePlayHref} small="GET IT ON" big="Google Play">
              <PlayIcon />
            </StoreBadge>
          </div>

          <ul className="mt-[38px] space-y-[24px] text-[15px] leading-[24px]">
            {CONTACT_LINKS.map((l) => (
              <li key={l.label} className="max-w-[220px]">
                <FooterLink href={l.href} className="text-[#6a0dd6] hover:text-[#4a05a0]">
                  {l.label}
                </FooterLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Լողացող զանգի կոճակ */}
      <a
        href={phone}
        aria-label="Զանգահարել"
        className={`group fixed bottom-6 right-6 z-40 flex h-[60px] w-[60px] items-center justify-center rounded-full bg-gradient-to-br from-[#d9b8ff] to-[#b57cf5] text-white shadow-[0_8px_24px_rgba(140,80,230,0.35)] transition duration-200 hover:scale-105 hover:shadow-[0_10px_30px_rgba(140,80,230,0.5)] ${FOCUS}`}
      >
        <span
          className="absolute inset-0 rounded-full bg-[#b57cf5]/40 motion-safe:animate-ping [animation-duration:2.8s]"
          aria-hidden="true"
        />
        <svg viewBox="0 0 24 24" className="relative h-[26px] w-[26px] fill-current" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25c1.100.37 2.300.57 3.600.57a1 1 0 011 1V20a1 1 0 01-1 1C10.600 21 3 13.400 3 4a1 1 0 011-1h3.500a1 1 0 011 1c0 1.300.2 2.500.57 3.600a1 1 0 01-.25 1z" />
        </svg>
      </a>
    </footer>
  );
}
