import React, { useState } from "react";
import { Maximize2, X } from "lucide-react";

const STRUCTURE_IMAGE =
  "https://www.evoca.am/file_manager/structure/final/structure-hy.png";

export default function Structure() {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <div className="w-full bg-white text-[#222222]">
      <section className="max-w-[1240px] mx-auto px-4 md:px-6 pt-10 pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h1 className="text-[28px] md:text-[36px] font-bold text-[#222222]">
            Բանկի կառուցվածքը
          </h1>

          <button
            type="button"
            onClick={() => setIsZoomed(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-[13px] font-semibold text-[#6c17d9] hover:bg-purple-50 transition-colors cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" />
            <span>Մեծացնել սխեման</span>
          </button>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-3 sm:p-6 overflow-x-auto">
          <img
            src={STRUCTURE_IMAGE}
            alt="Բանկի կառուցվածքը"
            onClick={() => setIsZoomed(true)}
            className="w-full min-w-[780px] h-auto object-contain cursor-zoom-in select-none"
          />
        </div>
      </section>

      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-[1400px] w-full max-h-[92vh] overflow-auto p-4 sm:p-6 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[18px] sm:text-[22px] font-bold text-[#222222]">
                Բանկի կառուցվածքը
              </h2>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                aria-label="Փակել"
                className="p-2 rounded-full hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            <img
              src={STRUCTURE_IMAGE}
              alt="Բանկի կառուցվածքը"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
