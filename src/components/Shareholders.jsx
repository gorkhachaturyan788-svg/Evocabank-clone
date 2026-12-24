import React, { useState } from "react";
import { ChevronUp, ChevronDown, FileDown } from "lucide-react";

const SHAREHOLDER_IMAGE =
  "https://www.evoca.am/file_manager/Shareholders/Mareta%20Gevorkyan%20Evocabank.png";

const ATTENTION_ITEMS = [
  "«ԷՎՈԿԱԲԱՆԿ» ԲԲԸ-ի յուրաքանչյուր բաժնետեր, համաձայն «Բանկերի և բանկային գործունեության մասին» Հայաստանի Հանրապետության օրենքի 43-րդ հոդվածի 4-րդ մասի, իրավունք ունի ստանալու մեր վերջին տարեկան հաշվետվության և արտաքին աուդիտի եզրակացության պատճենները:",
  "«ԷՎՈԿԱԲԱՆԿ» ԲԲԸ-ի տեղաբաշխված քվեարկող բաժնետոմսերի 2%-ին և ավելիին տիրապետող յուրաքանչյուր բաժնետեր իրավունք ունի ստանալու «Բանկերի և բանկային գործունեության մասին» Հայաստանի Հանրապետության օրենքի 43-րդ հոդվածի 4-րդ և 5-րդ մասերով սահմանված տեղեկությունները:",
  "Վերոնշյալ տեղեկությունները տրամադրում ենք ԱՆՎՃԱՐ՝ բաժնետիրոջ գրավոր դիմումը ստանալուց հետո 3 (երեք) աշխատանքային օրվա ընթացքում: Գրավոր դիմումը կարող է ներկայացվել առձեռն՝ մեր Գլխամասային գրասենյակում, ցանկացած մասնաճյուղում կամ ներկայացուցչությունում, էլեկտրոնային հասցեով՝ hello@evoca.am կամ փոստով՝ ՀՀ, 0010, ք. Երևան, Հանրապետության 44/2 հասցեով:",
  "Շահաբաժինների բաշխումը կատարվում է ՀՀ օրենսդրական ակտերի համաձայն և Բանկի կանոնադրությամբ սահմանված կարգով:",
];

const CAPITAL_CHANGES = [
  "2011թ. Բանկի կանոնադրական կապիտալը համալրվել է 7.2 մլրդ դրամով՝ կազմելով 14 մլրդ. 400 մլն. դրամ:",
  "Մեր մասնակիցների 08.07.2016թ. արտահերթ ընդհանուր ժողովի որոշմամբ՝ Բանկը սահմանափակ պատասխանատվության ընկերությունից վերակազմավորվել է փակ բաժնետիրական ընկերության և մեր փաստացի համալրված կանոնադրական կապիտալը (14 մլրդ. 400 մլն. դրամ) բաժանվել է 144,000 հատ հասարակ բաժնետոմսերի, յուրաքանչյուրը՝ 100,000 դրամ անվանական արժեքով:",
  "2016թ. Բանկի կանոնադրական կապիտալը համալրվել է 3 մլրդ. 550 մլն. դրամով և կազմել 17 մլրդ. 950 մլն. դրամ: Մենք տեղաբաշխել ենք 100,000 դրամ անվանական արժեքով 35,500 հատ արտոնյալ բաժնետոմս:",
  "2020թ. Բանկի կանոնադրական կապիտալը համալրվել է 2 մլրդ. 50 մլն. դրամով և կազմել 20 մլրդ. դրամ: Այդ թվում՝ մենք տեղաբաշխել ենք նաև 29.05.2020թ. թողարկման 100,000 դրամ անվանական արժեքով 14,500 հատ արտոնյալ բաժնետոմս:",
  "2020թ. ՀՀ քաղաքացի Մարետա Գևորկյանը դարձել է Բանկի ուղղակի նշանակալից բաժնետերը:",
  "2022թ. ՀՀ քաղաքացի Մարետա Գևորկյանի կողմից Բանկի կանոնադրական կապիտալը համալրվել է 3 մլրդ. դրամով և կազմել 23 մլրդ. դրամ: Այդ թվում՝ մենք տեղաբաշխել ենք 12.03.2022թ. թողարկման 100,000 ՀՀ դրամ անվանական արժեքով 7,500 հատ արտոնյալ բաժնետոմս:",
];

const DIVIDEND_HISTORY = [
  "2003-2006 թթ. մեր մասնակիցների միջև շահաբաժիններ չեն բաշխվել: Ընդհանուր ժողովի որոշմամբ՝ փաստացի ստացված զուտ շահույթն ուղղվել է մեր կանոնադրական հիմնադրամի համալրմանը կամ որպես չբաշխված շահույթ թողնվել մեր տրամադրության տակ:",
  "2006թ. 9 ամսվա գործունեության արդյունքներով մեր մասնակիցներին միջանկյալ վճարվել է 80 մլն. դրամ շահաբաժին:",
  "2007թ. 9 ամսվա գործունեության արդյունքներով մեր մասնակիցներին միջանկյալ վճարվել է 55 մլն. դրամ շահաբաժին:",
  "2008թ. փաստացի ստացված զուտ շահույթն Ընդհանուր ժողովի որոշմամբ թողնվել է մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2009թ. Ընդհանուր ժողովի որոշմամբ՝ փաստացի ստացված զուտ շահույթից 70 մլն. դրամ վճարվել է մեր մասնակիցներին, իսկ մնացած մասը՝ թողնվել մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2010-2012 թթ. փաստացի ստացված զուտ շահույթը, Ընդհանուր ժողովի որոշմամբ, թողնվել է մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2013թ. փաստացի ստացված զուտ շահույթից 895 մլն. դրամ վճարվել է մեր մասնակիցներին, իսկ մնացած մասը՝ թողնվել մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2014թ. փաստացի ստացված զուտ շահույթը, Ընդհանուր ժողովի որոշմամբ, թողնվել է մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2015թ. փաստացի ստացված զուտ շահույթը, Ընդհանուր ժողովի որոշմամբ, թողնվել է մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2016թ. փաստացի ստացված զուտ շահույթը, Ընդհանուր ժողովի որոշմամբ, թողնվել է մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2017թ. փաստացի ստացված զուտ շահույթից 78 մլն. դրամ վճարվել է մեր մասնակիցներին, իսկ մնացած մասը թողնվել մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2018թ. փաստացի ստացված զուտ շահույթից 426 մլն. դրամ վճարվել է մեր մասնակիցներին, իսկ մնացած մասը թողնվել մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2019թ. փաստացի ստացված զուտ շահույթից 426 մլն. ՀՀ դրամ վճարվել է մեր մասնակիցներին, իսկ մնացած մասը թողնվել մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2020թ. փաստացի ստացված զուտ շահույթից 426 մլն. ՀՀ դրամ վճարվել է մեր մասնակիցներին, իսկ մնացած մասը թողնվել մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2021թ. փաստացի ստացված զուտ շահույթից 482 մլն. ՀՀ դրամ վճարվել է մեր մասնակիցներին, իսկ մնացած մասը թողնվել մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
  "2022թ. փաստացի ստացված զուտ շահույթից 571 մլն. դրամ վճարվել է մեր մասնակիցներին, իսկ մնացած մասը թողնվել մեր տրամադրության տակ՝ որպես չբաշխված շահույթ:",
];

const DOCUMENTS = [
  { title: "Բանկային գործունեության լիցենզիա", href: "#" },
  { title: "Բանկի Գրանցման վկայականը", href: "#" },
  { title: "Կանոնադրություն", href: "#" },
];

export default function Shareholders() {
  const [openSections, setOpenSections] = useState({
    attention: true,
    capital: true,
    dividends: true,
  });

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-full bg-white text-[#222222]">
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 pt-12 pb-24">
        <h1 className="text-[28px] md:text-[36px] font-bold text-[#222222] mb-10">
          Բաժնետերեր
        </h1>

        {/* Shareholder Profile */}
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-8 md:gap-12 items-start mb-14">
          <div className="w-full max-w-[260px] rounded-lg overflow-hidden bg-gray-100">
            <img
              src={SHAREHOLDER_IMAGE}
              alt="Մարետա Գևորգյան"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="space-y-4 text-[14px] md:text-[15px] leading-relaxed text-[#222222]">
            <h2 className="text-[20px] md:text-[22px] font-bold text-[#6c17d9]">
              Մարետա Գևորգյան
            </h2>

            <p>
              Մարետա Գևորգյանը միանձնյա տիրապետում է Evocabank-ի բաժնետոմսերի
              100%-ին:
              <br />
              Նա ծնվել է Դիլիջանում, ավարտել Դիլիջանի միջնակարգ դպրոցը, այնուհետև՝
              Երևանի պետական մանկավարժական ակադեմիան:
              <br />
              2008 թվականից բնակվելով Շվեյցարիայում՝ նա ակտիվորեն ներգրավված է
              բանկային, տարածքային զարգացման և սոցիալական
              նախաձեռնություններում՝ նպաստելով Հայաստանի կայուն զարգացմանը:
            </p>

            <p>
              <strong>Նշում.</strong> Բանկն անուղղակի նշանակալից մասնակից չունի:
            </p>
          </div>
        </div>

        {/* Accordions */}
        <div className="space-y-8 mb-16">
          {/* Ուշադրություն */}
          <div className="rounded-2xl border border-[#6c17d9] bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection("attention")}
              className="w-full flex items-center gap-4 px-6 sm:px-8 py-5 text-left cursor-pointer"
            >
              {openSections.attention ? (
                <ChevronUp className="w-5 h-5 text-[#6c17d9] shrink-0" />
              ) : (
                <ChevronDown className="w-5 h-5 text-[#6c17d9] shrink-0" />
              )}
              <span className="text-[17px] sm:text-[19px] font-bold text-[#222222]">
                Ուշադրություն
              </span>
            </button>

            {openSections.attention && (
              <div className="px-6 sm:px-14 pb-7 pt-2">
                <ul className="space-y-4">
                  {ATTENTION_ITEMS.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3.5 text-[14px] sm:text-[15px] leading-relaxed">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#6c17d9] shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Տեղեկատվություն մեր կանոնադրական կապիտալի փոփոխության վերաբերյալ */}
          <div className="rounded-2xl border border-[#6c17d9] bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection("capital")}
              className="w-full flex items-center gap-4 px-6 sm:px-8 py-5 text-left cursor-pointer"
            >
              {openSections.capital ? (
                <ChevronUp className="w-5 h-5 text-[#6c17d9] shrink-0" />
              ) : (
                <ChevronDown className="w-5 h-5 text-[#6c17d9] shrink-0" />
              )}
              <span className="text-[17px] sm:text-[19px] font-bold text-[#222222]">
                Տեղեկատվություն մեր կանոնադրական կապիտալի փոփոխության վերաբերյալ
              </span>
            </button>

            {openSections.capital && (
              <div className="px-6 sm:px-14 pb-7 pt-2">
                <ul className="space-y-4">
                  {CAPITAL_CHANGES.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3.5 text-[14px] sm:text-[15px] leading-relaxed">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#6c17d9] shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Տեղեկատվություն շահաբաժինների բաշխման վերաբերյալ */}
          <div className="rounded-2xl border border-[#6c17d9] bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => toggleSection("dividends")}
              className="w-full flex items-center gap-4 px-6 sm:px-8 py-5 text-left cursor-pointer"
            >
              {openSections.dividends ? (
                <ChevronUp className="w-5 h-5 text-[#6c17d9] shrink-0" />
              ) : (
                <ChevronDown className="w-5 h-5 text-[#6c17d9] shrink-0" />
              )}
              <span className="text-[17px] sm:text-[19px] font-bold text-[#222222]">
                Տեղեկատվություն շահաբաժինների բաշխման վերաբերյալ
              </span>
            </button>

            {openSections.dividends && (
              <div className="px-6 sm:px-14 pb-7 pt-2">
                <ul className="space-y-4">
                  {DIVIDEND_HISTORY.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3.5 text-[14px] sm:text-[15px] leading-relaxed">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#6c17d9] shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Documents */}
        <div>
          <h2 className="text-[22px] md:text-[26px] font-bold text-[#222222] mb-6">
            Փաստաթղթեր
          </h2>

          <div className="space-y-4">
            {DOCUMENTS.map((docItem) => (
              <a
                key={docItem.title}
                href={docItem.href}
                className="flex items-center gap-4 px-6 py-4 rounded-xl bg-[#f3effc] hover:bg-[#ebe3fb] transition-colors"
              >
                <FileDown className="w-6 h-6 text-[#6c17d9] shrink-0" />
                <span className="text-[15px] font-semibold text-[#222222]">
                  {docItem.title}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
