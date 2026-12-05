import React, { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useCartStore } from "../useCartStore";

function getLoanDetails(loan) {
  return [loan.metric1, loan.metric2, loan.metric3]
    .filter((item) => typeof item === "string" && item.trim())
    .map((item) => {
      const colonIdx = item.indexOf(":");
      if (colonIdx === -1) {
        return { label: "", value: item.trim() };
      }
      return {
        label: item.slice(0, colonIdx).trim(),
        value: item.slice(colonIdx + 1).trim(),
      };
    });
}

export default function BusinessLoans() {
  const cartItems = useCartStore((state) => state.cartItems);
  const toggleCartItem = useCartStore((state) => state.toggleCartItem);

  const [businessLoans, setBusinessLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchBusinessLoans() {
      try {
        setLoading(true);
        setError(null);
        const snap = await getDoc(doc(db, "pages", "business_loans"));

        if (!isMounted) return;

        if (snap.exists()) {
          const data = snap.data() || {};
          setBusinessLoans(Array.isArray(data.items) ? data.items : []);
        } else {
          setBusinessLoans([]);
        }
      } catch (err) {
        if (isMounted) {
          console.error("Failed to fetch business loans from Firestore:", err);
          setError("Տվյալները բեռնելիս սխալ առաջացավ։");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchBusinessLoans();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="w-full bg-white font-['Noto_Sans_Armenian','Noto_Sans',Arial,sans-serif] text-[#1d1d1f] py-12 px-6 lg:px-16">
      <div className="max-w-[1440px] mx-auto">
        <h1 className="text-[32px] md:text-[40px] font-bold text-[#1d1d1f] mb-10">
          Բիզնես վարկեր
        </h1>

        {error && (
          <div className="mb-6 rounded-[12px] border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
            {error}
          </div>
        )}

        {loading && (
          <p className="mb-6 text-[14px] text-[#6e6e73]">Թարմացվում են տվյալները...</p>
        )}

        <div className="space-y-8">
          {businessLoans.map((loan, index) => {
            const loanId = loan.id || `b-loan-${index + 1}`;
            const loanWithId = { ...loan, id: loanId };
            const isInCart = cartItems.some((i) => i.id === loanId);
            const details = getLoanDetails(loan);

            return (
              <div
                key={loanId}
                className="relative flex flex-col lg:flex-row items-center justify-between border border-[#e6e6e6] rounded-[24px] p-6 lg:p-8 bg-[#faf8fc] hover:shadow-lg transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleCartItem(loanWithId)}
                  className="absolute top-6 right-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer transition-transform active:scale-95"
                  title={isInCart ? "Հեռացնել զամբյուղից" : "Ավելացնել զամբյուղում"}
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill={isInCart ? "#ef4444" : "none"}
                    stroke={isInCart ? "#ef4444" : "#9ca3af"}
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </button>

                <div className="w-full lg:w-[350px] h-[220px] bg-white rounded-[16px] overflow-hidden flex items-center justify-center p-4 mb-6 lg:mb-0 shrink-0 border border-[#eee]">
                  <img
                    src={loan.image}
                    alt={loan.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <div className="flex-grow lg:px-8 space-y-4">
                  <h3 className="text-[22px] font-bold text-[#1d1d1f]">{loan.title}</h3>
                  <p className="text-[15px] text-[#4a4a4c] leading-relaxed max-w-[800px]">
                    {loan.description}
                  </p>

                  <div className="flex flex-wrap gap-8 pt-2">
                    {details.map((det, idx) => (
                      <div key={idx}>
                        <span className="text-[20px] lg:text-[24px] font-extrabold text-[#6a00d1] block">
                          {det.value}
                        </span>
                        {det.label && (
                          <span className="text-[13px] text-[#7a7d7e] font-medium">
                            {det.label}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 lg:mt-0 shrink-0">
                  <button
                    type="button"
                    className="px-6 py-3 bg-[#f0eaf8] text-[#6a00d1] font-bold rounded-[12px] hover:bg-[#6a00d1] hover:text-white transition-colors"
                  >
                    Մանրամասն &gt;
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}