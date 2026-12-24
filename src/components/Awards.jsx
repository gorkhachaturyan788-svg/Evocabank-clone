import React, { useMemo, useState } from "react";
import { Award } from "lucide-react";

const AWARDS = [
  {
    year: "2026",
    title: "Դեպոզիտարիայի ավտոմատացված",
    org: "AMX",
    logo: "https://www.evoca.am/images-cache/awards/1/17823898849383/140x65.png",
  },
  {
    year: "2026",
    title: "Լավագույն ՓՄՁ բանկը Հայաստանում",
    org: "The Digital Banker",
    logo: "https://www.evoca.am/images-cache/awards/1/17793449348871/140x65.png",
  },
  {
    year: "2026",
    title: "Excellence in Travel Segment Innovation",
    org: "Mastercard",
    logo: "https://www.evoca.am/images-cache/awards/1/17793444931672/140x65.png",
  },
  {
    year: "2025",
    title: "Best AI-Powered Mobile App",
    org: "The Digital Banker",
    logo: "https://www.evoca.am/images-cache/awards/1/17701876298505/140x65.png",
  },
  {
    year: "2025",
    title: "Highest Cashless Achievement",
    org: "Visa International",
    logo: "https://www.evoca.am/images-cache/awards/1/17696923392309/140x65.png",
  },
  {
    year: "2025",
    title: "Լավագույն թվային բանկը Հայաստանում 2025",
    org: "Global Finance",
    logo: "https://www.evoca.am/images-cache/awards/1/17635322442852/140x65.png",
  },
  {
    year: "2025",
    title: "Ամենանորարար ՓՄՁ վարկավորման գործընկերները",
    org: "International Finance Magazine",
    logo: "https://www.evoca.am/images-cache/awards/1/17574258664115/140x65.jpg",
  },
  {
    year: "2025",
    title: "Լավագույն Բանկը Հայաստանում 2025",
    org: "International Investor Magazine",
    logo: "https://www.evoca.am/images-cache/awards/1/1751877049822/140x65.png",
  },
  {
    year: "2025",
    title: "Best Mobile Banking in Armenia",
    org: "Global Business & Finance Magazine",
    logo: "https://www.evoca.am/images-cache/awards/1/17383050368673/140x65.png",
  },
  {
    year: "2025",
    title: "Լավագույն ՓՄՁ բանկը Հայաստանում",
    org: "The Digital Banker",
    logo: "https://www.evoca.am/images-cache/awards/1/17435922177711/140x65.png",
  },
  {
    year: "2025",
    title: "Most Innovative Digital Bank in Armenia",
    org: "Global Business & Finance Magazine",
    logo: "https://www.evoca.am/images-cache/awards/1/17383046771156/140x65.png",
  },
  {
    year: "2025",
    title: "Award for the Development of International Banking",
    org: "BACEE",
    logo: "https://www.evoca.am/images-cache/awards/1/17518766542368/140x65.jpg",
  },
  {
    year: "2025",
    title: "Excellence in New Products Development",
    org: "Mastercard",
    logo: "https://www.evoca.am/images-cache/awards/1/17375257427062/140x65.png",
  },
  {
    year: "2025",
    title: "Լավագույն ՓՄՁ բանկը Հայաստանում",
    org: "Global Finance",
    logo: "https://www.evoca.am/images-cache/awards/1/1737525618015/140x65.png",
  },
  {
    year: "2024",
    title: "Highest Cashless Ratio Achievement",
    org: "Visa International",
    logo: "https://www.evoca.am/images-cache/awards/1/17313099132025/140x65.jpg",
  },
  {
    year: "2024",
    title: "Լավագույն բջջային նորարարական բանկային",
    org: "Armenia Digital Awards",
    logo: "https://www.evoca.am/images-cache/awards/1/17313900934253/140x65.png",
  },
  {
    year: "2024",
    title: "Լավագույն վեբ դիզայն՝ evoca.am",
    org: "Armenia Digital Awards",
    logo: "https://www.evoca.am/images-cache/awards/1/17072198344896/140x65.png",
  },
  {
    year: "2024",
    title: "Ամենաինովացիոն թվային բանկը Հայաստանում",
    org: "Global Business and Finance Magazine",
    logo: "https://www.evoca.am/images-cache/awards/1/17241397647186/140x65.png",
  },
  {
    year: "2024",
    title: "Լավագույն թվային բանկը Հայաստանում",
    org: "Global Banking & Finance Review",
    logo: "https://www.evoca.am/images-cache/awards/1/17310464503321/140x65.png",
  },
  {
    year: "2024",
    title: "Աջակցություն Project Management-ի",
    org: "PMI Armenia",
    logo: "https://www.evoca.am/images-cache/awards/1/17310464503321/140x65.png",
  },
];

export default function Awards() {
  const [selectedYear, setSelectedYear] = useState("all");

  const years = useMemo(() => {
    const unique = Array.from(new Set(AWARDS.map((a) => a.year)));
    return unique.sort((a, b) => Number(b) - Number(a));
  }, []);

  const filteredAwards = useMemo(() => {
    if (selectedYear === "all") return AWARDS;
    return AWARDS.filter((a) => a.year === selectedYear);
  }, [selectedYear]);

  return (
    <div className="w-full bg-[#f4f2f8] text-[#222222] overflow-hidden">
      <style>{`
        @keyframes evocaFloatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1.5deg); }
        }
        @keyframes evocaFloatShape {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(8px) rotate(-12deg); }
        }
      `}</style>

      <section className="max-w-[1240px] mx-auto px-4 md:px-6 pt-12 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8 text-[#6c17d9]" />
            <h1 className="text-[28px] md:text-[36px] font-bold text-[#222222]">
              Մրցանակներ
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedYear("all")}
              className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                selectedYear === "all"
                  ? "bg-[#6c17d9] text-white"
                  : "bg-white text-[#333333] border border-gray-200 hover:border-[#6c17d9]"
              }`}
            >
              Բոլորը
            </button>
            {years.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setSelectedYear(year)}
                className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                  selectedYear === year
                    ? "bg-[#6c17d9] text-white"
                    : "bg-white text-[#333333] border border-gray-200 hover:border-[#6c17d9]"
                }`}
              >
                {year} թ.
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-8 items-start">
          {/* Animated decorative left panel */}
          <div className="relative hidden lg:flex items-center justify-center h-[440px] rounded-3xl bg-white/70 border border-white select-none">
            <div
              className="w-56 h-56 rounded-full border-[14px] border-amber-300/80 shadow-[inset_0_0_24px_rgba(217,119,6,0.22),0_12px_30px_rgba(108,23,217,0.08)] flex items-center justify-center"
              style={{ animation: "evocaFloatSlow 5.5s ease-in-out infinite" }}
            >
              <div className="w-40 h-40 rounded-full border-[3px] border-dashed border-amber-400/70 flex items-center justify-center">
                <Award className="w-16 h-16 text-amber-500/80" />
              </div>
            </div>

            <div
              className="absolute top-10 left-12 w-6 h-6 rounded-md bg-[#c026d3]/70"
              style={{ animation: "evocaFloatShape 4.2s ease-in-out infinite" }}
            />
            <div
              className="absolute top-20 right-14 w-5 h-5 rotate-45 bg-amber-300/80"
              style={{ animation: "evocaFloatShape 5s ease-in-out infinite 0.6s" }}
            />
            <div
              className="absolute bottom-14 left-16 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-b-[22px] border-b-[#6c17d9]/50"
              style={{ animation: "evocaFloatShape 6s ease-in-out infinite 1s" }}
            />
          </div>

          {/* Awards cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredAwards.map((award, idx) => (
              <article
                key={`${award.year}-${award.title}-${idx}`}
                className="bg-white rounded-2xl p-6 sm:p-7 shadow-[0_8px_24px_rgba(34,34,34,0.05)] border border-transparent hover:border-[#6c17d9] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[210px]"
              >
                <div>
                  <div className="text-[22px] sm:text-[24px] font-bold text-[#6c17d9] mb-2">
                    {award.year} թ.
                  </div>
                  <h2 className="text-[16px] sm:text-[18px] font-bold text-[#222222] leading-snug">
                    {award.title}
                  </h2>
                </div>

                <div className="flex items-end justify-between gap-4 pt-6 mt-4 border-t border-gray-100">
                  <span className="text-[13px] text-[#555555] leading-tight">
                    {award.org}
                  </span>
                  <img
                    src={award.logo}
                    alt={award.org}
                    className="h-[42px] w-auto max-w-[120px] object-contain shrink-0"
                    loading="lazy"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
