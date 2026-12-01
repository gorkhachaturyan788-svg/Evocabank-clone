import React from "react";

const ShareIconBox = ({ label, href = "#", children }) => (
  <a
    href={href}
    aria-label={label}
    className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#ececef] text-[#7a7d85] transition-colors hover:bg-[#e1dff0] hover:text-[#6a00d1]"
  >
    {children}
  </a>
);

export default function ResidencyCriteria() {
  return (
    <main className="w-full bg-white font-['Noto_Sans_Armenian','Noto_Sans',Arial,sans-serif] text-[#1d1d1f]">
      <div className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 md:px-12 md:py-14">
        {/* Գլխավոր վերնագիր */}
        <h1 className="max-w-[780px] text-[28px] font-bold leading-[1.25] tracking-[-0.01em] text-[#1d1d1f] sm:text-[36px] md:text-[42px]">
          Հաճախորդի ռեզիդենտության չափանիշներ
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
            {/* Ո՞վ է համարվում ՀՀ ռեզիդենտ */}
            <section aria-labelledby="resident-heading">
              <h2
                id="resident-heading"
                className="text-[17px] font-bold text-[#6a00d1] sm:text-[18px]"
              >
                Ո՞վ է համարվում ՀՀ ռեզիդենտ.
              </h2>

              <p className="mt-4">
                Ձեր Ռեզիդենտության կարգավիճակը որոշվում է՝ հաշվի առնելով երկու կարևոր հանգամանք։
              </p>

              <p className="mt-5">Դուք համարվում եք ՀՀ ռեզիդենտ, եթե</p>

              <ul className="mt-3 space-y-3 pl-1">
                <li className="flex items-start gap-3.5">
                  <span
                    className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#6a00d1]"
                    aria-hidden="true"
                  />
                  <span>
                    տվյալ հարկային տարում{" "}
                    <strong className="font-bold text-[#6a00d1]">
                      ՀՀ-ում գտնվել եք 183 և ավելի օր
                    </strong>
                    ,
                  </span>
                </li>
                <li className="flex items-start gap-3.5">
                  <span
                    className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#6a00d1]"
                    aria-hidden="true"
                  />
                  <span>
                    Ձեր{" "}
                    <strong className="font-bold text-[#6a00d1]">
                      կենսական շահերի կենտրոնը ՀՀ-ում է
                    </strong>
                    ։
                  </span>
                </li>
              </ul>

              <p className="mt-6">
                Կենսական շահերի կենտրոնը գնահատելիս կարող են հաշվի առնվել, օրինակ, Ձեր
                ընտանիքի բնակության վայրը, մշտական բնակության վայրը, հիմնական աշխատանքը կամ
                բիզնեսը, գույքը, եկամուտների աղբյուրներն ու տնտեսական գործունեությունը։
              </p>
            </section>

            {/* ՀՀ ռեզիդենտ չե՞ք */}
            <section aria-labelledby="non-resident-heading" className="mt-10">
              <h2
                id="non-resident-heading"
                className="text-[17px] font-bold text-[#6a00d1] sm:text-[18px]"
              >
                ՀՀ ռեզիդենտ չե՞ք.
              </h2>

              <p className="mt-4">
                Դուք այլ երկրի քաղաքացի եք և չե՞ք համապատասխանում ՀՀ ռեզիդենտության չափանիշներին։
              </p>

              <p className="mt-5">
                Բանկի հաճախորդ կարող եք դառնալ, եթե բավարարում եք ստորև նշված պայմաններից{" "}
                <strong className="font-bold text-[#6a00d1]">առնվազն մեկին</strong>.
              </p>

              <ol className="mt-5 space-y-6">
                <li>
                  <h3 className="text-[16px] font-bold text-[#6a00d1]">
                    1. Անշարժ գույք ՀՀ-ում
                  </h3>
                  <p className="mt-1.5">
                    ՀՀ-ում ունեք անշարժ գույք և դրա նկատմամբ սեփականության իրավունքը հաստատող
                    գրանցման վկայական։
                  </p>
                </li>

                <li>
                  <h3 className="text-[16px] font-bold text-[#6a00d1]">
                    2. Ավանդ՝ առնվազն 6 ամիս ժամկետով
                  </h3>
                  <p className="mt-1.5">
                    Evocabank-ում պատրաստվում եք ներդնել առնվազն 6 ամիս ժամկետով ավանդ հետևյալ
                    սահմանաչափերով՝
                  </p>

                  <ul className="mt-4 space-y-2.5 pl-1">
                    <li className="flex items-center gap-3.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full bg-[#6a00d1]"
                        aria-hidden="true"
                      />
                      <span>20,000 ԱՄՆ դոլար,</span>
                    </li>
                    <li className="flex items-center gap-3.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full bg-[#6a00d1]"
                        aria-hidden="true"
                      />
                      <span>20,000 եվրո,</span>
                    </li>
                    <li className="flex items-center gap-3.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full bg-[#6a00d1]"
                        aria-hidden="true"
                      />
                      <span>1,500,000 ՌԴ ռուբլի</span>
                    </li>
                    <li className="flex items-center gap-3.5">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full bg-[#6a00d1]"
                        aria-hidden="true"
                      />
                      <span>կամ դրանց համարժեք ՀՀ դրամ</span>
                    </li>
                  </ul>
                </li>
              </ol>

              {/* Լրացուցիչ համարակալված կետեր երկրորդ նկարից */}
              <ol start={1} className="mt-8 space-y-6">
                <li>
                  <h3 className="text-[16px] font-bold text-[#6a00d1]">
                    1. Անհատ ձեռնարկատեր ՀՀ-ում
                  </h3>
                  <p className="mt-1.5">
                    ՀՀ-ում գրանցված եք որպես անհատ ձեռնարկատեր և ունեք համապատասխան գրանցման
                    վկայական։
                  </p>
                </li>

                <li>
                  <h3 className="text-[16px] font-bold text-[#6a00d1]">
                    2. Մասնակից կամ բաժնետեր ՀՀ-ում գրանցված ընկերությունում
                  </h3>
                  <p className="mt-1.5">
                    ՀՀ-ում գրանցված ընկերության բաժնետեր եք, և այդ կարգավիճակը հաստատված է
                    համապատասխան փաստաթղթերով։
                  </p>
                </li>
              </ol>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}