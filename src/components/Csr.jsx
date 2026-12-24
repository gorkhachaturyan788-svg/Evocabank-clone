import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const HERO_IMAGE =
  "https://www.evoca.am/images-cache/menu/1/17108330711252/780x585.png";

const CSR_AREAS = [
  "Նորագույն տեխնոլոգիաների զարգացում,",
  "Երիտասարդության կրթական, գիտական և մշակութային նախաձեռնություններ,",
  "Հասարակական կարևոր նշանակություն ունեցող նախաձեռնություններ,",
  "Հասարակության առավել խոցելի խմբեր, մասնավորապես՝ ծնողազուրկ կամ հատուկ խնամքի տակ գտնվող երեխաներ:",
];

const LATEST_NEWS = [
  {
    id: "winter-in-dilijan",
    tag: "CSR",
    title: "Evocabank-ը՝ «Ձմեռը Դիլիջանում» նախագծի հովանավոր",
    date: "12.12.2026",
    image:
      "https://www.evoca.am/images-cache/news/1/17980180029577/439x320.png",
    to: "/news",
  },
  {
    id: "keron-impact-gala",
    tag: "CSR",
    title: "Evocabank-ը՝ Keron Impact Gala / Paris 2026-ի հովանավոր",
    date: "02.12.2026",
    image:
      "https://www.evoca.am/images-cache/news/1/17979184544216/439x320.png",
    to: "/news",
  },
  {
    id: "dilidogs-city",
    tag: "CSR",
    title: "Evocabank-ն աջակցում է DiliDogs City նախաձեռնությանը",
    date: "05.06.2026",
    image:
      "https://www.evoca.am/images-cache/news/1/17978463398478/439x320.png",
    to: "/news",
  },
];

export default function Csr() {
  return (
    <div className="w-full bg-white text-[#222222]">
      {/* Hero */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-6 pt-10 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] items-stretch">
          <div className="bg-[#f5f3fa] rounded-tl-2xl rounded-bl-2xl lg:rounded-bl-[96px] px-8 py-12 sm:px-14 sm:py-16 flex flex-col justify-center">
            <h1 className="text-[30px] sm:text-[40px] font-bold text-[#222222] leading-[1.18] mb-6">
              Կորպորատիվ
              <br />
              Սոցիալական
              <br />
              Պատասխանատվություն
            </h1>
            <p className="text-[14px] sm:text-[15px] text-[#333333] leading-relaxed max-w-[440px]">
              Մենք մեծ կարևորություն ենք տալիս CSR-ին՝ ապահովելով մեր
              գործունեության դրական ազդեցությունը թե՛ հասարակության, թե՛
              շրջակա միջավայրի վրա:
            </p>
          </div>

          <div className="bg-[#6c2cf5] overflow-hidden min-h-[280px] sm:min-h-[380px]">
            <img
              src={HERO_IMAGE}
              alt="Կորպորատիվ Սոցիալական Պատասխանատվություն"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 py-8 md:py-12 space-y-6 text-[15px] leading-relaxed text-[#222222]">
        <p>
          <span className="font-bold text-[#6c17d9]">Evocabank</span>-ում
          Կորպորատիվ սոցիալական պատասխանատվությունը կարևորագույն արժեք է, որն
          արտացոլվում է Բանկի գրեթե բոլոր նախաձեռնություններում: Բանկը
          շարունակաբար աջակցություն է ցուցաբերում հանրության տարբեր խմբերին և
          հասարակական նախաձեռնություններին հետևյալ ոլորտներում՝
        </p>

        <ul className="space-y-4 pl-2 sm:pl-6">
          {CSR_AREAS.map((area) => (
            <li key={area} className="flex items-start gap-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#6c17d9] shrink-0 mt-2" />
              <span>{area}</span>
            </li>
          ))}
        </ul>

        <p className="pt-2">
          Մեր բոլորի կողմից Կորպորատիվ սոցիալական պատասխանատվության ուղղված
          յուրաքանչյուր փոքրիկ քայլ վկայում է աշխարհն ավելի լուսավոր ու
          գեղեցիկ դարձնելու կարևորության մասին:
        </p>
      </section>

      {/* Latest News */}
      <section className="w-full bg-[#f5f3fa] mt-10 py-14 md:py-20">
        <div className="max-w-[1240px] mx-auto px-4 md:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <h2 className="text-[26px] md:text-[34px] font-bold text-[#222222]">
              Վերջին նորությունները
            </h2>

            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#e9e1fa] text-[#6c17d9] text-[14px] font-semibold hover:bg-[#ddd0f8] transition-colors"
            >
              <span>Բոլոր նորությունները</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LATEST_NEWS.map((item) => (
              <Link
                key={item.id}
                to={item.to}
                className="group bg-white rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(34,34,34,0.05)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="h-[220px] w-full overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 text-[12px] font-semibold text-[#555555] mb-3">
                      <span className="w-[3px] h-3.5 bg-[#9be15d] rounded-full" />
                      <span>{item.tag}</span>
                    </div>

                    <h3 className="text-[16px] font-bold text-[#222222] group-hover:text-[#6c17d9] transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <div className="mt-6 text-[12px] text-[#9a9a9a]">
                    {item.date}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
