import React from "react";

const BOARD_MEMBERS = [
  {
    name: "ՎԱՐՈՒԺԱՆ ԱՎԵՏԻՔՅԱՆ, LL.M., MPA",
    role: "Խորհրդի նախագահ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/16776012013335/230x230.png",
  },
  {
    name: "ՄԱՐՏԱ ԷԶԱՐՐԻ",
    role: "Խորհրդի անդամ, Աուդիտ կոմիտեի անդամ, Ռազմավարության կոմիտեի անդամ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17544805530896/230x230.png",
  },
  {
    name: "ՎԱԶԳԵՆ ԳԵՎՈՐԿՅԱՆ, MBA, PhD",
    role: "Խորհրդի անդամ, Ռազմավարության կոմիտեի նախագահ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17550915579199/230x230.png",
  },
  {
    name: "ՄԱՐԻՆԱ ԲՈՒԿԻ, MBA",
    role: "Խորհրդի անդամ Աուդիտ կոմիտեի նախագահ, Ռազմավարության կոմիտեի անդամ, Ռիսկերի և համապատասխանության կոմիտեի անդամ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17544805642771/230x230.png",
  },
  {
    name: "ԽՈՍԵ ՄԱՐԻԱ ՄՈՐԵՆՈ ԴԵ ԲԱՐՐԵԴԱ, LL.M., MBA, PhD",
    role: "Խորհրդի անդամ, Ռիսկերի և համապատասխանության կոմիտեի նախագահ, Ռազմավարության կոմիտեի անդամ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/1675080847328/230x230.png",
  },
  {
    name: "ՊԻԵՐ ԿԱԶԻՅԱԿ, MBA",
    role: "Խորհրդի անդամ, Ռիսկերի և համապատասխանության կոմիտեի անդամ, Ռազմավարության կոմիտեի անդամ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17544805424545/230x230.png",
  },
  {
    name: "ԱՐԿԱԴԻ ՍԱՆԴԼԵՐ",
    role: "Խորհրդի անդամ, Աուդիտ կոմիտեի անդամ, Ռազմավարության կոմիտեի անդամ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17884208691388/230x230.png",
  },
];

const EXECUTIVE_BOARD = [
  {
    name: "ԿԱՐԵՆ ԵՂԻԱԶԱՐՅԱՆ, MBA, PhD",
    role: "Վարչության նախագահ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17943823973597/230x230.png",
  },
  {
    name: "ԱՐՄԵՆ ՀԱԿՈԲՅԱՆ, PhD",
    role: "Վարչության նախագահի առաջին տեղակալ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17943144078258/230x230.png",
  },
  {
    name: "ՏԱԹԵՎԻԿ ԽԱՉԱՏՐՅԱՆ, MBA, PMP",
    role: "Վարչության նախագահի տեղակալ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17943158136188/230x230.png",
  },
  {
    name: "ՀԱՅԿ ՊԵՏՐՈՍՅԱՆ",
    role: "Վարչության նախագահի տեղակալ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17943157425191/230x230.png",
  },
  {
    name: "ԼԻԼԻԹ ԳԱԲՈՅԱՆ, MBA",
    role: "Վարչության նախագահի տեղակալ Ֆինանսական գծով",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17944840561314/230x230.png",
  },
  {
    name: "ԷՄՄԱ ՋԱՆԻՆՅԱՆ, MBA, PhD, FCCA",
    role: "Վարչության անդամ, Գլխավոր հաշվապահ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17948329798951/230x230.png",
  },
  {
    name: "ՍՄԲԱՏ ՄԱՐՏԻՐՈՍՅԱՆ",
    role: "Վարչության անդամ, Իրավաբանական վարչության պետ",
    image:
      "https://www.evoca.am/images-cache/team_members/1/17943157969221/230x230.png",
  },
];

const INTERNAL_AUDIT = [
  {
    name: "ՆԱԶԵԼԻ ԵՂՈՅԱՆ, CIA",
    role: "Ներքին աուդիտի ստորաբաժանման ղեկավար",
    image:
      "https://www.evoca.am/images-cache/team_members/1/16282549740688/230x230.png",
  },
];

function MemberCard({ member }) {
  return (
    <div className="group flex flex-col items-center text-center cursor-pointer">
      <div className="relative w-[190px] sm:w-[210px] h-[185px] sm:h-[205px] mb-5 flex items-end justify-center">
        <div
          className="absolute top-0 inset-x-0 h-[155px] rounded-t-2xl bg-[#f3f3f5] group-hover:bg-[#6c17d9] transition-colors duration-300"
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          }}
        />
        <img
          src={member.image}
          alt={member.name}
          className="relative z-10 w-[175px] sm:w-[195px] h-[180px] sm:h-[200px] object-contain object-bottom transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <h3 className="text-[13px] sm:text-[14px] font-bold uppercase tracking-wide leading-snug mb-2 max-w-[230px] text-[#222222] group-hover:text-[#6c17d9] transition-colors duration-300">
        {member.name}
      </h3>

      <p className="text-[12px] sm:text-[13px] text-[#444444] leading-relaxed max-w-[230px]">
        {member.role}
      </p>
    </div>
  );
}

export default function Management() {
  return (
    <div className="w-full bg-white text-[#222222]">
      <section className="max-w-[1240px] mx-auto px-4 md:px-6 pt-12 pb-24 space-y-16">
        <h1 className="text-[28px] md:text-[36px] font-bold text-[#222222]">
          Ղեկավարություն
        </h1>

        <div>
          <h2 className="text-[22px] md:text-[26px] font-bold text-[#222222] mb-10">
            Բանկի խորհուրդ
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-12">
            {BOARD_MEMBERS.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[22px] md:text-[26px] font-bold text-[#222222] mb-10">
            Բանկի վարչություն
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-12">
            {EXECUTIVE_BOARD.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[22px] md:text-[26px] font-bold text-[#222222] mb-10">
            Բանկի ներքին աուդիտ
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-12">
            {INTERNAL_AUDIT.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
