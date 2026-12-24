import React from "react";

const PARTNERS = [
  {
    name: "CHiP Store",
    logo: "https://www.evoca.am/images-cache/partners/1/17104032198171/348x150_grayscale.png",
  },
  {
    name: "Ֆաբ Լաբ Հայաստան",
    logo: "https://www.evoca.am/images-cache/partners/1/17077436606929/348x150_grayscale.png",
  },
  {
    name: "IMR — International Marketing Research",
    logo: "https://www.evoca.am/images-cache/partners/1/17107493820339/348x150_grayscale.png",
  },
  {
    name: "Dignisi",
    logo: "https://www.evoca.am/images-cache/partners/1/17072192942611/348x150_grayscale.png",
  },
  {
    name: "Wizzy Kids Business Club",
    logo: "https://www.evoca.am/images-cache/partners/1/17072192435541/348x150_grayscale.png",
  },
  {
    name: "KamoBlog",
    logo: "https://www.evoca.am/images-cache/partners/1/16104577054001/348x150_grayscale.png",
  },
  {
    name: "Dalma Garden Mall",
    logo: "https://www.evoca.am/images-cache/partners/1/16104583322099/348x150_grayscale.png",
  },
];

export default function Partners() {
  return (
    <div className="w-full bg-white text-[#222222]">
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 pt-12 pb-24">
        <h1 className="text-[28px] md:text-[36px] font-bold text-[#222222] mb-10">
          Գործընկերներ
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#efe8fc]">
          {PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="group h-[200px] sm:h-[220px] flex items-center justify-center px-8 py-6 border-r border-b border-[#efe8fc] bg-white hover:bg-[#faf7ff] transition-colors duration-300"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-[120px] max-w-full object-contain grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
