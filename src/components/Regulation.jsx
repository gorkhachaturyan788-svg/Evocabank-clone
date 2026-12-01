import React from "react";

const LAWS = [
  "«Հայաստանի Հանրապետության Քաղաքացիական օրենսգիրքը»,",
  "«Բանկային գաղտնիքի մասին»,",
  "«Բանկային ավանդների ներգրավման մասին»,",
  "«Վճարման հանձնարարականով միջոցների փոխանցումների մասին»,",
  "«Արժութային կարգավորման և արժութային վերահսկողության մասին»,",
  "«Արժեթղթերի շուկայի մասին»,",
  "«Ֆիզիկական անձանց բանկային ավանդների հատուցումը երաշխավորելու մասին»,",
  "«Վճարահաշվարկային համակարգերի և վճարահաշվարկային կազմակերպությունների մասին»,",
  "«Փողերի լվացման և ահաբեկչության ֆինանսավորման դեմ պայքարի մասին»,",
  "«Սպառողական կրեդիտավորման մասին»,",
  "«Բնակարանային հիփոթեքային կրեդիտավորման մասին»,",
  "«Պետական կենսաթոշակների մասին»,",
  "«Ֆինանսական համակարգի հաշտարարի մասին»,",
  "«Պետական նպաստների մասին»,",
  "«Բանկերի և բանկային գործունեության մասին»։",
];

const CBA_ACTS = [
  "Կանոնակարգ 8/01 «Տարեկան փաստացի տոկոսադրույքի հաշվարկման բացատրություններ և օրինակներ»,",
  "Կանոնակարգ 8/02 «Բանկային ավանդների տարեկան տոկոսային եկամտաբերության հաշվարկումը»,",
  "Կանոնակարգ 8/03 «Ֆինանսական կազմակերպությունների և ֆինանսական խմբերի կողմից տեղեկությունների հրապարակումը»,",
  "Կանոնակարգ 8/04 «Հաճախորդների բողոքների քննության գործընթացը կարգավորող ներքին իրավական ակտերին ներկայացվող նվազագույն պայմաններ և սկզբունքներ»,",
  "Կանոնակարգ 8/05 «Ֆինանսական կազմակերպությունների գործարար վարվելակերպի կանոնները»,",
  "Կանոնակարգ 9 «ՀՀ տարածքում գործող բանկերում կանխիկ դրամով կատարվող գործառնությունները»։",
];

const DOCUMENTS = [
  {
    title:
      "«Անցանկալի հաճախորդների հետ հարաբերությունների կառավարման» ընթացակարգ (Ուժի մեջ է 30.0...",
    href: "#",
  },
  {
    title: "Բնապահպանական և սոցիալական կառավարման համակարգ",
    href: "#",
  },
  {
    title: "Հաճախորդների սպասարկման գործելակարգ 01.09.2026թ.",
    href: "#",
  },
  {
    title: "Տեղեկատվական անվտանգության քաղաքականություն (Ուժի մեջ է 25.12.2025թ.-ից)",
    href: "#",
  },
];

const FileDownloadIcon = () => (
  <svg
    className="h-6 w-6 shrink-0 text-[#6a00d1]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="12" y1="11" x2="12" y2="17" />
    <polyline points="9.5 14.5 12 17 14.5 14.5" />
  </svg>
);

const ShareIconBox = ({ label, href = "#", children }) => (
  <a
    href={href}
    aria-label={label}
    className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#ececef] text-[#7a7d85] transition-colors hover:bg-[#e1dff0] hover:text-[#6a00d1]"
  >
    {children}
  </a>
);

export default function Regulation() {
  return (
    <main className="w-full bg-white font-['Noto_Sans_Armenian','Noto_Sans',Arial,sans-serif] text-[#1d1d1f]">
      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 md:px-12 md:py-14">
        {/* Գլխավոր վերնագիր */}
        <h1 className="max-w-[780px] text-[28px] font-bold leading-[1.25] tracking-[-0.01em] text-[#1d1d1f] sm:text-[36px] md:text-[42px]">
          Կարգավորում
        </h1>

        <div className="mt-9 flex flex-col gap-6 md:mt-11 md:flex-row md:items-start md:gap-14">
          {/* Ձախ կողմի սոցիալական կիսվելու կոճակներ */}
          <aside
            aria-label="Կիսվել"
            className="flex flex-row gap-2 md:sticky md:top-28 md:flex-col"
          >
            <ShareIconBox label="Facebook">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.2 2 10 3.7 10 6v2H7.5v3H10v11h4V11h2.7l.4-3z" />
              </svg>
            </ShareIconBox>
            <ShareIconBox label="LinkedIn">
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4.5 8.5h3.4V20H4.5V8.5zM6.2 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 8.5h3.2v1.6c.5-.9 1.7-1.9 3.5-1.9 3.6 0 4.3 2.4 4.3 5.5V20h-3.4v-5.6c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20H10V8.5z" />
              </svg>
            </ShareIconBox>
            <ShareIconBox label="Instagram">
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm5.3-3.7a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" />
              </svg>
            </ShareIconBox>
          </aside>

          {/* Հիմնական բովանդակություն */}
          <article className="max-w-[960px] flex-1 text-[15px] leading-[1.75] text-[#2b2b2f] sm:text-[16px]">
            <h2 className="text-[22px] font-bold leading-[1.35] text-[#1d1d1f] sm:text-[26px]">
              Բանկի կողմից ծառայությունների մատուցումը կարգավորվում է ՝
            </h2>

            {/* 1. ՀՀ Օրենքներով */}
            <section className="mt-7">
              <div className="flex items-center gap-3.5 text-[16px] font-bold text-[#6a00d1] sm:text-[17px]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#6a00d1]" aria-hidden="true" />
                <span>ՀՀ Օրենքներով՝</span>
              </div>

              <ul className="mt-3.5 space-y-3 pl-5">
                {LAWS.map((law) => (
                  <li key={law} className="flex items-start gap-3">
                    <span
                      className="mt-3 h-[2px] w-2.5 shrink-0 bg-[#6a00d1]"
                      aria-hidden="true"
                    />
                    <span>{law}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 2. ՀՀ Կենտրոնական Բանկի նորմատիվ իրավական ակտերով */}
            <section className="mt-9">
              <div className="flex items-center gap-3.5 text-[16px] font-bold text-[#6a00d1] sm:text-[17px]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#6a00d1]" aria-hidden="true" />
                <span>ՀՀ Կենտրոնական Բանկի նորմատիվ իրավական ակտերով՝</span>
              </div>

              <ul className="mt-3.5 space-y-3 pl-5">
                {CBA_ACTS.map((act) => (
                  <li key={act} className="flex items-start gap-3">
                    <span
                      className="mt-3 h-[2px] w-2.5 shrink-0 bg-[#6a00d1]"
                      aria-hidden="true"
                    />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 3. Բանկի Խորհրդի կողմից հաստատված ներքին իրավական ակտերով */}
            <section className="mt-9">
              <div className="flex items-start gap-3.5 text-[16px] font-bold text-[#6a00d1] sm:text-[17px]">
                <span
                  className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#6a00d1]"
                  aria-hidden="true"
                />
                <span>
                  Բանկի Խորհրդի կողմից հաստատված ներքին իրավական ակտերով (կանոնակարգեր, կարգեր,
                  ընթացակարգեր և այլն)։
                </span>
              </div>
            </section>

            {/* Փաստաթղթեր բաժին */}
            <section aria-labelledby="documents-heading" className="mt-12">
              <h2
                id="documents-heading"
                className="text-[22px] font-bold text-[#1d1d1f] sm:text-[24px]"
              >
                Փաստաթղթեր
              </h2>

              <div className="mt-5 space-y-4">
                {DOCUMENTS.map((doc) => (
                  <a
                    key={doc.title}
                    href={doc.href}
                    download
                    className="flex items-center gap-4 rounded-[8px] bg-[#f4f1fa] px-5 py-4 text-[14px] font-medium text-[#1d1d1f] transition-colors hover:bg-[#ebe4f7] sm:text-[15px]"
                  >
                    <FileDownloadIcon />
                    <span className="truncate">{doc.title}</span>
                  </a>
                ))}
              </div>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}

