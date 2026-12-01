import React from "react";
import { Link } from "react-router-dom";

const DOCUMENTS = [
  {
    title:
      "«Անցանկալի հաճախորդների հետ հարաբերությունների կառավարման» ընթացակարգ (Ուժի մեջ է 30.0...",
    href: "#",
  },
  {
    title: "Բողոքների քննության կանոններ (01.09.2026թ.)",
    href: "#",
  },
  {
    title: "Ինչ անել, եթե բողոք ունեք (01.09.2026թ.)",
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

export default function CustomerRightsPage() {
  return (
    <main className="w-full bg-white font-['Noto_Sans_Armenian','Noto_Sans',Arial,sans-serif] text-[#1d1d1f]">
      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 md:px-12 md:py-14">
        {/* Գլխավոր վերնագիր */}
        <h1 className="max-w-[780px] text-[28px] font-bold leading-[1.25] tracking-[-0.01em] text-[#1d1d1f] sm:text-[36px] md:text-[42px]">
          Հաճախորդի իրավունքները (Բողոքի ներկայացման կանոններ)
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
            <h2 className="text-[16px] font-bold text-[#1d1d1f] sm:text-[17px]">
              Հարգելի Հաճախորդներ՝
            </h2>

            <p className="mt-5">
              Մեր կողմից հաճախորդների բողոք-պահանջների ընդունման, քննարկման և որոշումների
              կայացման (արձագանքման) գործընթացը կարգավորվում է «Էվոկաբանկ» ԲԲԸ կողմից
              հաստատված՝ Բողոքների քննության կանոններով։
            </p>

            <p className="mt-6">
              Ձեր իրավունքները կարող են պաշտպանվել ինչպես դատական կարգով, այնպես էլ
              Ֆինանսական համակարգի հաշտարարի միջոցով։ Ֆինանսական համակարգի հաշտարարի
              քննությանը ենթակա պահանջներ են համարվում այն բողոք պահանջները, որոնք
              ներկայացվում են ֆիզիկական անձ հաճախորդի կողմից մեր դեմ, կապված են մեր
              ծառայությունների հետ և պարունակում են 10 մլն դրամը կամ դրան համարժեք
              արտարժույթով գումարը չգերազանցող գույքային պահանջ։
            </p>

            <p className="mt-6">
              Եթե Ձեր և Մեր միջև կնքվել է արբիտրաժային համաձայնություն, ապա մեր միջև
              ծագող վեճերը ենթակա են լուծման արբիտրաժային դատարանի կողմից («Առևտրային
              արբիտրաժի մասին» ՀՀ օրենքին, Արբիտրաժային դատարանի կանոնադրությանը և
              արբիտրաժային կանոնակարգին համապատասխան)։
            </p>

            <p className="mt-6">
              Ֆինանսական համակարգի հաշտարարի գործունեությանը մանրամասն կարող եք ծանոթանալ{" "}
              <a
                href="https://www.fsm.am"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#6a00d1] underline underline-offset-2 hover:text-[#4e009c]"
              >
                www.fsm.am
              </a>{" "}
              պաշտոնական կայքում։ Ֆինանսական համակարգի հաշտարարի քննությանը ենթակա
              պահանջներին առնչվող հարցերով կարող եք դիմել մեր Իրավաբանական բաժին՝
              այցելելով Գլխամասային գրասենյակ կամ զանգահարելով{" "}
              <a
                href="tel:+37410605555"
                className="font-bold text-[#6a00d1] underline underline-offset-2 hover:text-[#4e009c]"
              >
                (010) 60-55-55
              </a>{" "}
              հեռախոսահամարով։
            </p>

            {/* Ուշադրություն բաժին */}
            <section aria-labelledby="attention-heading" className="mt-10">
              <h2
                id="attention-heading"
                className="text-[17px] font-bold text-[#6a00d1] sm:text-[18px]"
              >
                Ուշադրություն
              </h2>

              <ul className="mt-4 space-y-5 pl-1">
                <li className="flex items-start gap-3.5">
                  <span
                    className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#6a00d1]"
                    aria-hidden="true"
                  />
                  <span>
                    Ցանկացած անձ իրավունք ունի ստանալ «Էվոկաբանկ» ԲԲԸ-ի վերաբերյալ
                    «Բանկերի և բանկային գործունեության մասին» ՀՀ օրենքի 20-րդ հոդվածի 3-րդ
                    մասով, 43-րդ հոդվածի 2-րդ մասով սահմանված տեղեկատվության պատճենները
                    (օրենքը կարող եք գտնել ՀՀ Կենտրոնական բանկի{" "}
                    <a
                      href="https://www.cba.am"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#6a00d1] underline underline-offset-2 hover:text-[#4e009c]"
                    >
                      www.cba.am
                    </a>{" "}
                    ինտերնետային հասցեում)։ Տեղեկատվության թղթային մեկ տպագիր էջի
                    արժեքը 50 դրամ է, իսկ էլեկտրոնային առաքման դեպքում անվճար է։
                  </span>
                </li>

                <li className="flex items-start gap-3.5">
                  <span
                    className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#6a00d1]"
                    aria-hidden="true"
                  />
                  <span>
                    Վերոնշյալ տեղեկությունները Բանկը տրամադրում է գրավոր դիմում ստանալուց 3
                    (երեք) աշխատանքային օրվա ընթացքում։ Գրավոր դիմումը կարող է
                    ներկայացվել հետևյալ ձևերով. առձեռն՝ Բանկի գլխամասային գրասենյակում,
                    ցանկացած մասնաճյուղում, էլեկտրոնային հասցեով՝{" "}
                    <a
                      href="mailto:hello@evoca.am"
                      className="font-bold text-[#6a00d1] underline underline-offset-2 hover:text-[#4e009c]"
                    >
                      hello@evoca.am
                    </a>{" "}
                    կամ փոստով՝ «Էվոկաբանկ» ԲԲԸ, ՀՀ, 0010, ք. Երևան, Հանրապետության 44/2
                    հասցեով։
                  </span>
                </li>
              </ul>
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