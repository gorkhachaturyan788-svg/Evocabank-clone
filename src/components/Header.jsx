import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useCartStore } from "../useCartStore";

const DESIGN_WIDTH = 1907;
const MIN_DESKTOP = 1280;

const TOP_LINKS = [
  { label: "Անհատ", path: "/", menuKey: "individual" },
  { label: "Բիզնես", path: "/business/loans", menuKey: "business" },
  { label: "Ակնթարթային վճարումներ", path: "/instant-payments" },
  { label: "Մեր մասին", path: "/about/general", menuKey: "about" },
  { label: "Նորություններ", path: "/news" },
  { label: "Բլոգ", path: "/blog" },
  { label: "Կարիերա", path: "/career/life", menuKey: "career" },
];

const DROPDOWNS = [
  {
    id: "requests",
    label: "Առցանց հայտեր",
    items: [
      { label: "Վարկի հայտ", href: "/online-application/loan" },
      { label: "Քարտի հայտ", href: "/online-application/card" },
      { label: "Ավանդի հայտ", href: "/online-application/deposit" },
    ],
  },
  {
    id: "contact",
    label: "Հետադարձ կապ",
    items: [
      { label: "Զանգահարել", href: "tel:+37410510510" },
      { label: "Գրել մեզ", href: "/contact-us" },
      { label: "Մասնաճյուղեր", href: "/branches" },
    ],
  },
];

const MENUS_BY_SECTION = {
  individual: [
    {
      label: "Վարկեր",
      path: "/loans/all",
      subItems: [
        { label: "Վարկեր", path: "/loans/all" },
        { label: "Վարկային պատմություն և սքոր", path: "/loans/history-score" },
        { label: "Կարևոր տեղեկատվություն", path: "/loans/important-info" },
      ],
    },
    {
      label: "Քարտեր",
      path: "/cards/all",
      subItems: [
        { label: "Քարտեր", path: "/cards/all" },
        { label: "Քարտերի տրամադրում և սպասարկում", path: "/cards/service" },
        { label: "Սոցիալական ապահովության վճարային քարտեր", path: "/cards/social" },
        { label: "Evoca Benefits", path: "/cards/benefits" },
      ],
    },
    {
      label: "Ավանդներ",
      path: "/deposits/all",
      subItems: [
        { label: "Ավանդներ", path: "/deposits/all" },
        { label: "Կարևոր տեղեկատվություն", path: "/deposits/info" },
      ],
    },
    {
      label: "Հաշիվներ",
      path: "/accounts/savings",
      subItems: [
        { label: "Evoca խնայողական հաշիվ", path: "/accounts/savings" },
        { label: "Հաշիվների բացում և սպասարկում", path: "/accounts/service" },
        { label: "Առարկայազուրկ մետաղական հաշիվներ", path: "/accounts/metal" },
        { label: "Ոչ ռեզիդենտ հաճախորդների հեռավար սպասարկում", path: "/accounts/non-resident" },
      ],
    },
    {
      label: "Փոխանցումներ",
      path: "/transfers/money",
      subItems: [
        { label: "Դրամական փոխանցումներ", path: "/transfers/money" },
        { label: "Վճարային համակարգեր", path: "/transfers/systems" },
      ],
    },
    {
      label: "Արժեթղթեր",
      path: "/securities/investment",
      subItems: [
        { label: "Ներդրումային ծառայություններ", path: "/securities/investment" },
        { label: "Պարտատոմսեր", path: "/securities/bonds" },
        { label: "ՀԿԴ ծառայություններ", path: "/securities/hkd" },
        { label: "Ռեպո/Հակադարձ Ռեպո գործարքներ", path: "/securities/repo" },
        { label: "EvocaINVEST", path: "/securities/evocainvest" },
      ],
    },
    { label: "EvocaSALARY", path: "/cards/salary", subItems: [] },
    { label: "EvocaTOUCH", path: "/evoca-touch", subItems: [] },
  ],

  business: [
    {
      label: "Վարկեր",
      path: "/business/loans",
      subItems: [{ label: "Բիզնես վարկեր", path: "/business/loans/business-loans" }],
    },
    {
      label: "Լիզինգ",
      path: "/business/leasing",
      subItems: [
        { label: "Evoca Leasing", path: "/business/leasing" },
        { label: "Հատուկ առաջարկ", path: "/business/leasing/special-offer" },
      ],
    },
    {
      label: "Հաշիվներ",
      path: "/business/accounts/opening",
      subItems: [
        { label: "Հաշիվների բացում և սպասարկում", path: "/business/accounts/opening" },
        { label: "Առարկայազուրկ մետաղական հաշիվներ", path: "/business/accounts/metal" },
      ],
    },
    {
      label: "Ավանդներ",
      path: "/business/deposits/classic",
      subItems: [{ label: "Դասական ավանդ", path: "/business/deposits/classic" }],
    },
    {
      label: "Արժեթղթերի շուկա",
      path: "/business/securities/investment",
      subItems: [
        { label: "Ներդրումային ծառայություններ", path: "/business/securities/investment" },
        { label: "Պարտատոմսեր", path: "/business/securities/bonds" },
        { label: "ՀԿԴ ծառայություններ", path: "/business/securities/hkd" },
        { label: "Ռեպո/Հակադարձ ռեպո գործարքներ", path: "/business/securities/repo" },
        { label: "EvocaINVEST", path: "/business/securities/evocainvest" },
      ],
    },
    {
      label: "Առևտրի ֆինանսավորում",
      path: "/business/trade-finance/guarantee",
      subItems: [
        { label: "Երաշխիք", path: "/business/trade-finance/guarantee" },
        { label: "Ֆակտորինգային ֆինանսավորում", path: "/business/trade-finance/factoring" },
        { label: "Ակրեդիտիվ", path: "/business/trade-finance/letter-of-credit" },
        { label: "Ինկասո", path: "/business/trade-finance/collection" },
      ],
    },
    {
      label: "Դիջիթալ",
      path: "/business/digital/vpos",
      subItems: [
        { label: "V-POS Տերմինալ", path: "/business/digital/vpos" },
        { label: "POS Տերմինալ", path: "/business/digital/pos" },
        { label: "Սակագներ", path: "/business/digital/tariffs" },
        { label: "Տերմինալի տեղադրման հայտ", path: "/business/digital/request" },
        { label: "Evoca Mobile POS` mPOS", path: "/business/digital/mpos" },
      ],
    },
    {
      label: "Այլ",
      path: "/business/other/safe-boxes",
      subItems: [
        { label: "Պահատուփեր", path: "/business/other/safe-boxes" },
        { label: "Փոխանցումներ", path: "/business/other/transfers" },
      ],
    },
  ],

  about: [
    {
      label: "Evoca-ի մասին",
      path: "/about/general",
      subItems: [
        { label: "Ընդհանուր", path: "/about/general" },
        { label: "Կառուցվածք", path: "/about/structure" },
        { label: "Բաժնետերեր", path: "/about/shareholders" },
        { label: "Ղեկավարություն", path: "/about/management" },
        { label: "Գործընկերներ", path: "/about/partners" },
        { label: "Մրցանակներ", path: "/about/awards" },
        { label: "CSR", path: "/about/csr" },
        { label: "Էվոկա Ֆինանսական խումբ", path: "/about/financial-group" },
      ],
    },
    {
      label: "Սակագներ",
      path: "/about/tariffs/individual-loans",
      subItems: [
        { label: "Վարկեր ֆիզիկական անձանց", path: "/about/tariffs/individual-loans" },
        { label: "Վարկեր իրավաբանական անձանց", path: "/about/tariffs/business-loans" },
        { label: "Միջնորդավճարների սակագները", path: "/about/tariffs/commissions" },
        { label: "Ավանդների սակագներ", path: "/about/tariffs/deposits" },
        { label: "Արխիվ", path: "/about/tariffs/archive" },
      ],
    },
    {
      label: "Հաշվետվություններ",
      path: "/about/reports/audit",
      subItems: [
        { label: "Աուդիտորական եզրակացություն", path: "/about/reports/audit" },
        { label: "Ֆինանսական հաշվետվություններ", path: "/about/reports/financial" },
        { label: "Ներդրողների համար", path: "/about/reports/investors" },
        { label: "Կիսամյակային հաշվետվություն", path: "/about/reports/semi-annual" },
        { label: "Տարեկան հաշվետվություն", path: "/about/reports/annual" },
      ],
    },
    {
      label: "Հայտարարություններ",
      path: "/about/announcements",
      subItems: [],
    },
  ],

  career: [
    {
      label: "Evoca Լայֆ",
      path: "/career/life/culture",
      subItems: [
        { label: "Մշակույթ", path: "/career/life/culture" },
        { label: "Առավելություններ", path: "/career/life/benefits" },
        { label: "Հաճախ տրվող հարցեր", path: "/career/life/faq" },
        { label: "Ինչպես ընդունվել աշխատանքի Evocabank-ում", path: "/career/life/how-to-apply" },
      ],
    },
    {
      label: "Աշխատանք և պրակտիկա",
      path: "/career/jobs/vacancies",
      subItems: [
        { label: "Աշխատանք Evoca-ում", path: "/career/jobs/vacancies" },
        { label: "Ուսումնական պրակտիկա", path: "/career/jobs/internship" },
        { label: "EvocaBRIDGE", path: "/career/jobs/bridge" },
      ],
    },
  ],
};

/* Icons */
const Chevron = ({ open }) => (
  <svg
    className={`h-[7px] w-3 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 1.5l5 5 5-5" />
  </svg>
);

const ArrowRight = () => (
  <svg
    className="h-4 w-4 shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

const CloseIcon = () => (
  <svg
    className="h-6 w-6"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
);

const PinIcon = () => (
  <svg className="h-[18px] w-[15px]" viewBox="4.5 1.5 15 21" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
    <path d="M12 1.5a7.5 7.5 0 0 0-7.5 7.5c0 5.4 6.2 12.1 6.9 12.8a1.1 1.1 0 0 0 1.6 0c.7-.7 6.9-7.4 6.9-12.8A7.5 7.5 0 0 0 12 1.5zm0 10.3a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6z" />
  </svg>
);

const MapIcon = () => (
  <svg className="h-[19px] w-[19px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z" />
    <path d="M8 2v16" />
    <path d="M16 6v16" />
  </svg>
);

const FaqIcon = () => (
  <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11.5" fill="currentColor" />
    <path d="M8.7 9.4a3.3 3.3 0 1 1 4.7 3c-.9.5-1.4 1.1-1.4 2.1" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" fill="none" />
    <circle cx="12" cy="17.9" r="1.5" fill="#fff" />
  </svg>
);

const CartIcon = () => (
  <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const GlobeIcon = () => (
  <svg className="h-[17px] w-[17px]" viewBox="2.5 2.5 19 19" aria-hidden="true">
    <circle cx="12" cy="12" r="9.5" fill="currentColor" />
    <g stroke="#fff" strokeWidth="1.6" fill="none">
      <ellipse cx="12" cy="12" rx="4" ry="9.5" />
      <path d="M2.5 12h19M4 7h16M4 17h16" />
    </g>
  </svg>
);

const SearchIcon = () => (
  <svg className="h-[19px] w-[19px]" viewBox="1.5 1.5 21 21" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <circle cx="10" cy="10" r="7" />
    <path d="M15.5 15.5L21.5 21.5" />
  </svg>
);

const BurgerIcon = () => (
  <svg className="h-[17px] w-[23px]" viewBox="0 0 26 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <path d="M1 2h24M7 10h18M1 18h24" />
  </svg>
);

const UserOfficeIcon = () => (
  <svg className="h-[16px] w-[16px] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const Logo = ({ light = false }) => (
  <svg role="img" aria-label="Evocabank" viewBox="0 0 176 35" className="block h-[26px] w-[131px] xl:h-[35px] xl:w-[176px]">
    <g fill="none" stroke={light ? "#ffffff" : "#7a7d7e"} strokeWidth="8">
      <path d="M4 17.5H31A13.5 13.5 0 1 0 26.2 27.8" />
      <circle cx="91" cy="17.5" r="13.5" />
      <path d="M136.85 7.95A13.5 13.5 0 1 0 136.85 27.05" />
      <circle cx="158.5" cy="17.5" r="13.5" />
      <path d="M172 0V35" />
    </g>
    <path fill={light ? "#ffffff" : "#6a00d1"} d="M36 0H49L55 18L61 0H68L56 35H51Z" />
  </svg>
);

const iconBtn = "flex cursor-pointer items-center justify-center bg-transparent text-black transition-colors hover:text-[#6a00d1]";

export default function Header({ onBurgerClick, onSearchClick }) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scale, setScale] = useState(1);
  const [activeSubTab, setActiveSubTab] = useState(0);
  const [user, setUser] = useState(null);

  // Մենյուի ընդհանուր վիճակ (աշխատում է բոլոր էկրանների վրա՝ առանց px սահմանափակման)
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedDrawerSection, setSelectedDrawerSection] = useState("Անհատ");
  const [mobileExpandedSection, setMobileExpandedSection] = useState("Անհատ");
  const [mobileExpandedCategory, setMobileExpandedCategory] = useState(null);

  const rightRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const cartItems = useCartStore((state) => state.cartItems);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const update = () => {
      const w = document.documentElement.clientWidth;
      setScale(w >= MIN_DESKTOP ? w / DESIGN_WIDTH : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (rightRef.current && !rightRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setDrawerOpen(false);
      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  // Երեք գծի կոճակը միշտ բացում է մենյուն (թե՛ հեռախոսով, թե՛ համակարգչով)
  const handleBurgerToggle = () => {
    if (location.pathname.startsWith("/business")) {
      setSelectedDrawerSection("Բիզնես");
      setMobileExpandedSection("Բիզնես");
    } else if (location.pathname.startsWith("/about")) {
      setSelectedDrawerSection("Մեր մասին");
      setMobileExpandedSection("Մեր մասին");
    } else if (location.pathname.startsWith("/career")) {
      setSelectedDrawerSection("Կարիերա");
      setMobileExpandedSection("Կարիերա");
    } else {
      setSelectedDrawerSection("Անհատ");
      setMobileExpandedSection("Անհատ");
    }

    setDrawerOpen((prev) => !prev);
    if (onBurgerClick) onBurgerClick();
  };

  const getMenuConfig = () => {
    if (location.pathname.startsWith("/business")) {
      return { mainLinks: MENUS_BY_SECTION.business };
    }
    if (location.pathname.startsWith("/about")) {
      return { mainLinks: MENUS_BY_SECTION.about };
    }
    if (location.pathname.startsWith("/career")) {
      return { mainLinks: MENUS_BY_SECTION.career };
    }
    if (["/news", "/blog", "/instant-payments", "/map"].some((p) => location.pathname.startsWith(p))) {
      return { mainLinks: [] };
    }
    return { mainLinks: MENUS_BY_SECTION.individual };
  };

  const currentConfig = getMenuConfig();

  useEffect(() => {
    if (currentConfig.mainLinks.length > 0) {
      const matchedIndex = currentConfig.mainLinks.findIndex(
        (link) =>
          link.subItems?.some((sub) => location.pathname.startsWith(sub.path)) ||
          (link.path && location.pathname === link.path)
      );
      setActiveSubTab(matchedIndex !== -1 ? matchedIndex : 0);
    } else {
      setActiveSubTab(0);
    }
  }, [location.pathname]);

  const activeMainItem = currentConfig.mainLinks[activeSubTab] || currentConfig.mainLinks[0];
  const isMapActive = location.pathname.startsWith("/map");

  const activeDrawerSectionObj = TOP_LINKS.find((item) => item.label === selectedDrawerSection) || TOP_LINKS[0];
  const activeDrawerCategories = activeDrawerSectionObj.menuKey ? MENUS_BY_SECTION[activeDrawerSectionObj.menuKey] || [] : [];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-t border-[#cfe3e0] bg-white font-['Noto_Sans_Armenian','Noto_Sans',Arial,sans-serif] text-[#1d1d1f]">
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Armenian:wght@400;500;600;700&display=swap');`}</style>

        <div style={{ zoom: scale }}>
          {/* ---------- 1. Top bar ---------- */}
          <div className="flex h-14 items-stretch justify-end border-b border-[#e6e6e6] px-4 sm:h-[72px] sm:px-6 xl:justify-between xl:pl-12 xl:pr-[60px]">
            <ul className="hidden items-stretch gap-2 xl:flex">
              {TOP_LINKS.map((l) => {
                const isActive = location.pathname.startsWith(l.path) && (l.path !== "/" || location.pathname === "/");
                return (
                  <li key={l.label} className="flex">
                    <Link
                      to={l.path}
                      className={`relative flex items-center px-[14.5px] text-[15px] transition-colors hover:text-[#6a00d1] ${
                        isActive ? "font-bold text-[#6a00d1]" : "font-semibold text-[#2b3a55]"
                      }`}
                    >
                      {isActive && <span className="absolute inset-x-0 top-0 h-[3px] bg-[#6a00d1]" aria-hidden="true" />}
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div ref={rightRef} className="flex items-center">
              {DROPDOWNS.map((d, i) => {
                const open = openDropdown === d.id;
                return (
                  <div key={d.id} className={`relative hidden xl:block ${i === 0 ? "mr-8" : "mr-10"}`}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenDropdown(open ? null : d.id)}
                      className="flex cursor-pointer items-center gap-3 text-[15px] font-bold text-[#6a00d1]"
                    >
                      {d.label}
                      <Chevron open={open} />
                    </button>

                    {open && (
                      <ul className="absolute -left-4 top-[calc(100%+18px)] z-50 min-w-[220px] rounded-[10px] border border-[#e6e6e6] bg-white py-2 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                        {d.items.map((it) => (
                          <li key={it.label}>
                            {it.href.startsWith("tel:") ? (
                              <a href={it.href} className="block px-[18px] py-2.5 text-[15px] font-medium hover:bg-[#f4ecfb] hover:text-[#6a00d1]">
                                {it.label}
                              </a>
                            ) : (
                              <Link to={it.href} className="block px-[18px] py-2.5 text-[15px] font-medium hover:bg-[#f4ecfb] hover:text-[#6a00d1]">
                                {it.label}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}

              <div className="flex items-center gap-[12px] sm:gap-[18px]">
                <Link to="/branches" aria-label="Մասնաճյուղեր" className={iconBtn}><PinIcon /></Link>

                <Link to="/cart" aria-label="Զամբյուղ" className={`${iconBtn} relative`}>
                  <CartIcon />
                  {cartItems.length > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                      {cartItems.length}
                    </span>
                  )}
                </Link>

                <Link to="/faq" aria-label="Հաճախ տրվող հարցեր" className={`${iconBtn} hidden sm:flex`}><FaqIcon /></Link>
                <button type="button" aria-label="Լեզու" className={`${iconBtn} hidden sm:flex`}><GlobeIcon /></button>
                <button type="button" aria-label="Որոնում" onClick={onSearchClick} className={iconBtn}><SearchIcon /></button>

                {user ? (
                  <div className="hidden sm:flex items-center gap-2 ml-1">
                    <Link
                      to="/login"
                      className="inline-flex items-center gap-2 rounded-full border border-[#6a00d1]/30 bg-[#f4ecfb] px-3.5 py-1.5 text-[13px] font-bold text-[#6a00d1] transition hover:bg-[#e9d8fa] max-w-[190px]"
                      title={user.email}
                    >
                      <UserOfficeIcon />
                      <span className="truncate">{user.email}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="cursor-pointer rounded-full border border-[#e6e6e6] px-2.5 py-1.5 text-[12px] font-semibold text-[#2b3a55] transition hover:border-[#6a00d1] hover:text-[#6a00d1]"
                    >
                      Ելք
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#6a00d1] bg-[#f4ecfb] px-3.5 py-1.5 text-[13px] sm:text-[14px] font-bold text-[#6a00d1] transition-colors hover:bg-[#6a00d1] hover:text-white ml-1 whitespace-nowrap"
                  >
                    <UserOfficeIcon />
                    <span>Անձնական գրասենյակ</span>
                  </Link>
                )}

                <Link
                  to="/map"
                  aria-label="Online քարտեզ"
                  title="Online քարտեզ"
                  className={`${iconBtn} ml-[2px] ${isMapActive ? "!text-[#6a00d1]" : ""}`}
                >
                  <MapIcon />
                </Link>

                {/* Երեք գծի կոճակը՝ միշտ բացում է մենյուն */}
                <button
                  type="button"
                  aria-label="Մենյու"
                  aria-expanded={drawerOpen}
                  onClick={handleBurgerToggle}
                  className={`${iconBtn} ml-1 ${drawerOpen ? "!text-[#6a00d1]" : ""}`}
                >
                  <BurgerIcon />
                </button>
              </div>
            </div>
          </div>

          {/* ---------- 2. Main bar ---------- */}
          <div className="flex h-16 items-center justify-between bg-white px-4 sm:h-20 sm:px-6 xl:h-[120px] xl:pl-[62px] xl:pr-[60px]">
            <div className="flex items-center">
              <Link to="/" aria-label="Evocabank" className="flex items-center xl:mr-[61px]">
                <Logo />
              </Link>

              {currentConfig.mainLinks.length > 0 && (
                <nav className="hidden items-center gap-11 xl:flex">
                  {currentConfig.mainLinks.map((l, index) => {
                    const isSelected = activeSubTab === index;
                    return (
                      <button
                        key={l.label}
                        onClick={() => {
                          setActiveSubTab(index);
                          if (l.path) {
                            navigate(l.path);
                          }
                        }}
                        className={`whitespace-nowrap text-[17px] transition-colors bg-transparent border-none cursor-pointer hover:text-[#6a00d1] ${
                          isSelected ? "font-bold text-[#6a00d1]" : "font-bold text-[#1d1d1f]"
                        }`}
                      >
                        {l.label}
                      </button>
                    );
                  })}
                </nav>
              )}
            </div>

            <a
              href="https://evocaonline.am"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-3xl bg-[#6a00d1] px-4 font-['Noto_Sans',Arial,sans-serif] text-[14px] font-bold text-white transition-colors hover:bg-[#5500a8] sm:h-[45px] sm:px-8 sm:text-[17px]"
            >
              EvocaONLINE
            </a>
          </div>

          {/* ---------- 3. Sub-bar ---------- */}
          {activeMainItem && activeMainItem.subItems && activeMainItem.subItems.length > 0 && (
            <div className="hidden xl:flex w-full bg-[#6a00d1] text-white py-3.5 px-[62px] items-center gap-8 shadow-inner overflow-x-auto no-scrollbar">
              {activeMainItem.subItems.map((sub, sIdx) => {
                const isSubActive = location.pathname === sub.path;
                return (
                  <Link
                    key={sIdx}
                    to={sub.path}
                    className={`text-[15px] whitespace-nowrap transition-all ${
                      isSubActive
                        ? "font-bold text-white bg-[#4c0099] px-3 py-1 rounded-md"
                        : "font-semibold text-white/90 hover:text-white"
                    }`}
                  >
                    {sub.label}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </header>

      {/* ===================================================================== */}
      {/* FULLSCREEN MENU OVERLAY: Աշխատում է և՛ հեռախոսով, և՛ համակարգչով        */}
      {/* ===================================================================== */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[100] font-['Noto_Sans_Armenian','Noto_Sans',Arial,sans-serif] text-white">
          {/* ---------- ՄՈԲԱՅԼ ՏԵՍՔ (փոքր էկրաններ՝ md-ից փոքր) ---------- */}
          <div className="flex h-full w-full flex-col overflow-y-auto bg-gradient-to-b from-[#6a00d1] to-[#460094] md:hidden">
            {/* Վերևի մաս՝ լոգո և X */}
            <div className="flex items-center justify-between px-5 py-5">
              <Link to="/" onClick={() => setDrawerOpen(false)}>
                <Logo light />
              </Link>
              <button
                type="button"
                aria-label="Փակել մենյուն"
                onClick={() => setDrawerOpen(false)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-white hover:bg-white/15"
              >
                <CloseIcon />
              </button>
            </div>

            {/* Ցանկ՝ սլաքներով և բացվող ենթաէջերով */}
            <div className="divide-y divide-white/25 border-t border-b border-white/25">
              {TOP_LINKS.map((sec) => {
                const cats = sec.menuKey ? MENUS_BY_SECTION[sec.menuKey] : null;
                const hasCats = cats && cats.length > 0;
                const isOpen = mobileExpandedSection === sec.label;

                return (
                  <div key={sec.label}>
                    <div className="flex items-center justify-between px-5 py-4">
                      {hasCats ? (
                        <button
                          type="button"
                          onClick={() => {
                            setMobileExpandedSection(isOpen ? null : sec.label);
                            setMobileExpandedCategory(null);
                          }}
                          className="flex flex-1 cursor-pointer items-center justify-between text-left text-[17px] font-bold text-white"
                        >
                          <span>{sec.label}</span>
                          <span className={`transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}>
                            <ArrowRight />
                          </span>
                        </button>
                      ) : (
                        <Link
                          to={sec.path}
                          onClick={() => setDrawerOpen(false)}
                          className="flex flex-1 items-center justify-between text-[17px] font-bold text-white"
                        >
                          <span>{sec.label}</span>
                        </Link>
                      )}
                    </div>

                    {/* Երբ սեղմում են օրինակ «Անհատ»-ի վրա՝ բացվում են Վարկեր, Քարտեր, Ավանդներ... */}
                    {hasCats && isOpen && (
                      <div className="bg-black/20 px-5 py-2 space-y-1">
                        {cats.map((cat, idx) => {
                          const catKey = `${sec.label}-${idx}`;
                          const hasSub = cat.subItems && cat.subItems.length > 0;
                          const isCatOpen = mobileExpandedCategory === catKey;

                          return (
                            <div key={cat.label} className="border-b border-white/10 last:border-b-0 py-1.5">
                              <div className="flex items-center justify-between">
                                <Link
                                  to={cat.path}
                                  onClick={() => setDrawerOpen(false)}
                                  className="py-1 text-[15px] font-semibold text-white hover:underline"
                                >
                                  {cat.label}
                                </Link>
                                {hasSub && (
                                  <button
                                    type="button"
                                    onClick={() => setMobileExpandedCategory(isCatOpen ? null : catKey)}
                                    className="p-2 text-white"
                                  >
                                    <Chevron open={isCatOpen} />
                                  </button>
                                )}
                              </div>

                              {/* Կոնկրետ ենթաէջերը (օր․ Վարկային պատմություն և սքոր) */}
                              {hasSub && isCatOpen && (
                                <ul className="mt-1 mb-2 ml-3 space-y-1.5 border-l border-white/30 pl-3">
                                  {cat.subItems.map((sub, sIdx) => (
                                    <li key={sIdx}>
                                      <Link
                                        to={sub.path}
                                        onClick={() => setDrawerOpen(false)}
                                        className="block py-1 text-[14px] text-white/90 hover:text-white"
                                      >
                                        {sub.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Առցանց հայտեր, Հետադարձ կապ, Անձնական գրասենյակ */}
            <div className="px-5 py-6 space-y-5">
              {DROPDOWNS.map((d) => (
                <div key={d.id}>
                  <div className="text-[15px] font-bold text-white/80 mb-2">{d.label}</div>
                  <div className="flex flex-wrap gap-2">
                    {d.items.map((it) =>
                      it.href.startsWith("tel:") ? (
                        <a
                          key={it.label}
                          href={it.href}
                          className="rounded-lg bg-white/15 px-3 py-1.5 text-[13px] font-medium text-white hover:bg-white/25"
                        >
                          {it.label}
                        </a>
                      ) : (
                        <Link
                          key={it.label}
                          to={it.href}
                          onClick={() => setDrawerOpen(false)}
                          className="rounded-lg bg-white/15 px-3 py-1.5 text-[13px] font-medium text-white hover:bg-white/25"
                        >
                          {it.label}
                        </Link>
                      )
                    )}
                  </div>
                </div>
              ))}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/login"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-bold text-[#6a00d1]"
                >
                  <UserOfficeIcon />
                  <span>{user ? user.email : "Անձնական գրասենյակ"}</span>
                </Link>
                {user && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-full border border-white/50 px-4 py-2 text-[13px] font-semibold text-white"
                  >
                    Ելք
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* ---------- ՀԱՄԱԿԱՐԳՉԱՅԻՆ ՏԵՍՔ (md և բարձր՝ 2-րդ նկարի ոճով) ---------- */}
          <div className="hidden h-full w-full md:grid md:grid-cols-[340px_1fr] lg:grid-cols-[390px_1fr]">
            {/* Ձախ սյուն՝ լոգո և բաժիններ */}
            <div className="relative flex flex-col justify-between overflow-y-auto bg-[#16141f] px-8 py-8 lg:px-11">
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  background: "radial-gradient(circle at 20% 20%, #6a00d1 0%, transparent 55%), radial-gradient(circle at 80% 85%, #3b007a 0%, transparent 60%)",
                }}
              />

              <div className="relative z-10">
                <Link to="/" onClick={() => setDrawerOpen(false)} className="inline-block mb-10">
                  <Logo light />
                </Link>

                <nav className="flex flex-col items-end space-y-4">
                  {TOP_LINKS.map((sec) => {
                    const isSelected = selectedDrawerSection === sec.label;
                    const hasSub = Boolean(sec.menuKey && MENUS_BY_SECTION[sec.menuKey]?.length);

                    return (
                      <button
                        key={sec.label}
                        type="button"
                        onMouseEnter={() => {
                          if (hasSub) setSelectedDrawerSection(sec.label);
                        }}
                        onClick={() => {
                          if (hasSub) {
                            setSelectedDrawerSection(sec.label);
                          } else {
                            setDrawerOpen(false);
                            navigate(sec.path);
                          }
                        }}
                        className={`cursor-pointer bg-transparent border-none text-right text-[20px] lg:text-[22px] transition-colors ${
                          isSelected ? "font-bold text-[#b86bff]" : "font-semibold text-white hover:text-[#d29eff]"
                        }`}
                      >
                        {sec.label}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Ներքևի օգտակար հղումներ */}
              <div className="relative z-10 mt-8 border-t border-white/15 pt-5 text-right text-[13px] text-white/75 space-y-2">
                <div className="flex justify-end gap-4">
                  <Link to="/online-application/loan" onClick={() => setDrawerOpen(false)} className="hover:text-white">
                    Վարկի հայտ
                  </Link>
                  <Link to="/online-application/card" onClick={() => setDrawerOpen(false)} className="hover:text-white">
                    Քարտի հայտ
                  </Link>
                  <Link to="/contact-us" onClick={() => setDrawerOpen(false)} className="hover:text-white">
                    Կապ
                  </Link>
                </div>
              </div>
            </div>

            {/* Աջ մանուշակագույն դաշտ՝ ընտրված բաժնի կատեգորիաներն ու ենթաէջերը */}
            <div className="relative flex flex-col overflow-y-auto bg-gradient-to-br from-[#6a00d1] via-[#5d00ba] to-[#43008a] px-8 py-8 lg:px-14 lg:py-10">
              {/* Վերևի աջ փակելու կոճակ (X) */}
              <div className="flex justify-end mb-4">
                <button
                  type="button"
                  aria-label="Փակել մենյուն"
                  onClick={() => setDrawerOpen(false)}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white transition hover:bg-white/15"
                >
                  <CloseIcon />
                </button>
              </div>

              {/* Կատեգորիաների ցանց (Վարկեր, Քարտեր, Ավանդներ, Հաշիվներ...) */}
              {activeDrawerCategories.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-8 max-w-6xl">
                  {activeDrawerCategories.map((cat) => (
                    <div key={cat.label}>
                      <Link
                        to={cat.path}
                        onClick={() => setDrawerOpen(false)}
                        className="inline-block text-[18px] lg:text-[19px] font-bold text-white hover:underline mb-3"
                      >
                        {cat.label}
                      </Link>

                      {cat.subItems && cat.subItems.length > 0 && (
                        <ul className="space-y-2">
                          {cat.subItems.map((sub, sIdx) => (
                            <li key={sIdx}>
                              <Link
                                to={sub.path}
                                onClick={() => setDrawerOpen(false)}
                                className="text-[14px] lg:text-[15px] font-normal text-white/85 transition hover:text-white hover:translate-x-0.5 inline-block"
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-1 flex-col items-start justify-center max-w-xl">
                  <h3 className="text-[28px] font-bold mb-3">{activeDrawerSectionObj.label}</h3>
                  <p className="text-white/80 mb-6">Անցեք ընտրված բաժնի էջը։</p>
                  <Link
                    to={activeDrawerSectionObj.path}
                    onClick={() => setDrawerOpen(false)}
                    className="rounded-full bg-white px-6 py-2.5 text-[15px] font-bold text-[#6a00d1] hover:bg-white/90"
                  >
                    Բացել էջը
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}