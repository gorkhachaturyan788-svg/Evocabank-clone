import React from "react";
import { Check, Briefcase } from "lucide-react";

const HERO_IMAGE =
  "https://www.evoca.am/images-cache/menu/1/16194611253542/1920x634.jpg";

const BENEFITS = [
  "երկամսյա խորացված ուսումնական ծրագիր,",
  "ծանոթացում նորարար բանկային միջավայրին ներսից,",
  "գործնական կապերի հաստատում,",
  "ամսական 180.000 ՀՀ դրամ վարձատրություն՝ ներառյալ հարկերը և այլ պարտադիր վճարումները,",
  "անմիջապես ծրագրի ավարտից հետո աշխատանքի անցնելու հնարավորություն:",
];

const ELIGIBILITY = [
  "սովորում ես համալսարանի 4-րդ կուրսում, մագիստրատուրայում կամ մինչև 1 տարի է՝ ինչ ավարտել ես համալսարանը,",
  "ունես բարձր առաջադիմություն,",
  "հետաքրքրասեր ես, ակտիվ ու նպատակասլաց,",
  "սիրում ես բացահայտել նորը, սովորել և զարգանալ:",
];

const REQUIREMENTS = [
  "ինքնակենսագրական,",
  "ՄՕԳ-ի ցուցանիշը հաստատող տեղեկանք,",
  "«Նամակ ապագայից» այն մասին, թե ինչպես ես ամենամեծ 2 նպատակներդ դարձրել հաջողված նախագծեր:",
];

const PHASES = [
  {
    label: "Փուլ 1",
    text: "Տեսական ուսուցման ընթացքում մասնակիցներն ունենում են հանդիպումներ Բանկի մի շարք ստորաբաժանումների ղեկավարների հետ, ստանում խորացված գիտելիքներ բանկային պրոդուկտների, ծառայությունների և մի շարք գործընթացների վերաբերյալ:",
  },
  {
    label: "Փուլ 2",
    text: "Գործնական փուլի շրջանակում մասնակիցները հնարավորություն են ունենում տեսական և գործնական գիտելիքները կիրառել պրակտիկ միջավայրում: Այս փուլի ընթացքում մասնակիցները նաև ներգրավվում են նախագծերի մշակման և ներկայացման հետաքրքիր գործընթացում:",
  },
  {
    label: "Փուլ 3",
    text: "Տեսական և գործնական փուլերի ավարտից հետո իրականացվում է թեստավորում և ավարտական նախագծերի հանձնում: Լավագույն արդյունք ցուցաբերած մասնակիցները ստանում են աշխատանքի առաջարկ Evocabank-ից և սկսում իրենց մասնագիտական ուղին:",
  },
];

export default function EvocaBridge() {
  return (
    <div className="w-full bg-white text-[#222222]">
      {/* Hero Section */}
      <section className="relative w-full h-[360px] md:h-[460px] bg-[#f4a7c8] overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="EvocaBRIDGE"
          className="w-full h-full object-cover object-center"
        />

        <div className="absolute inset-x-0 bottom-0">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6">
            <div className="bg-[#f5f5f5]/95 backdrop-blur-sm max-w-[540px] rounded-t-xl px-8 py-9 md:px-12 md:py-11">
              <h1 className="text-[28px] md:text-[36px] font-bold text-[#1f1f1f] mb-2">
                EvocaBRIDGE
              </h1>
              <p className="text-[13px] md:text-[14px] text-[#333333]">
                EvocaBRIDGE: Bridging Ideas, Shaping The Future
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Card */}
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="bg-[#f5f4f8] rounded-2xl px-6 py-10 sm:px-14 sm:py-14 space-y-12">
          <div>
            <h2 className="text-[18px] sm:text-[21px] font-bold text-[#6c17d9] leading-snug mb-7">
              Չունե՞ս աշխատանքային փորձ, բայց փնտրո՞ւմ ես աշխատանք, ուրեմն
              EvocaBRIDGE ծրագիրը քեզ համար է!
            </h2>

            <ul className="space-y-5">
              {BENEFITS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <Check className="w-5 h-5 text-[#6c17d9] stroke-[3] shrink-0 mt-1" />
                  <span className="text-[15px] sm:text-[16px] text-[#222222] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2.5 mb-7">
              <Briefcase className="w-5 h-5 text-[#7a5c4d] shrink-0" />
              <p className="text-[16px] sm:text-[18px] text-[#222222]">
                <span className="font-bold text-[#6c17d9]">EvocaBRIDGE</span>-ին
                կարող ես մասնակցել, եթե…
              </p>
            </div>

            <ul className="space-y-5">
              {ELIGIBILITY.map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <Check className="w-5 h-5 text-[#6c17d9] stroke-[3] shrink-0 mt-1" />
                  <span className="text-[15px] sm:text-[16px] text-[#222222] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-2.5">
              <Briefcase className="w-5 h-5 text-[#7a5c4d] shrink-0 mt-0.5" />
              <p className="text-[16px] sm:text-[18px] text-[#222222] leading-relaxed">
                <span className="font-bold text-[#6c17d9]">EvocaBRIDGE</span>-ին
                մասնակցելու համար{" "}
                <a
                  href="mailto:evocabridge@evoca.am"
                  className="font-bold text-[#6c17d9] underline underline-offset-4 hover:text-[#530fb0]"
                >
                  evocabridge@evoca.am
                </a>{" "}
                էլեկտրոնային հասցեին ուղարկիր.
              </p>
            </div>

            <ul className="space-y-5">
              {REQUIREMENTS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <Check className="w-5 h-5 text-[#6c17d9] stroke-[3] shrink-0 mt-1" />
                  <span className="text-[15px] sm:text-[16px] text-[#222222] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-[14px] sm:text-[15px] text-[#222222] pt-2 leading-relaxed">
              Նախնական ընտրություն անցած թեկնածուների հետ կիրականացվեն
              անհատական հարցազրույցներ, որի արդյունքում կընտրվեն ծրագրի
              մասնակիցները:
            </p>
          </div>

          <div className="pt-2">
            <h2 className="text-[19px] sm:text-[22px] font-bold text-[#6c17d9] mb-5">
              Ծրագրի մանրամասներ.
            </h2>

            <p className="text-[15px] sm:text-[16px] font-semibold text-[#6c17d9] mb-4">
              EvocaBRIDGE-ն իրականացվում է 3 փուլերով՝
            </p>

            <div className="space-y-4">
              {PHASES.map((phase) => (
                <p
                  key={phase.label}
                  className="text-[15px] sm:text-[16px] text-[#222222] leading-relaxed"
                >
                  <span className="font-semibold text-[#6c17d9]">
                    {phase.label}:
                  </span>{" "}
                  {phase.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
