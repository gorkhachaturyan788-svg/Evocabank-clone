import React, { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

function normalizeSections(rawSections) {
  if (!Array.isArray(rawSections)) return [];

  return rawSections.map((sec, idx) => {
    let paragraphs = [];

    if (Array.isArray(sec.content)) {
      paragraphs = sec.content.filter((line) => typeof line === "string" && line.trim());
    } else if (typeof sec.itemsText === "string") {
      paragraphs = sec.itemsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
    }

    return {
      id: sec.id || `section-${idx + 1}`,
      title: sec.title || "",
      content: paragraphs,
    };
  });
}

export default function CardService() {
  const [pageData, setPageData] = useState({
    pageTitle: "",
    infoHeading: "",
    documentsHeading: "",
    sections: [],
    documents: [],
    bannerTitle: "",
    bannerDescription: "",
    bannerVideoUrl: "",
    bannerPosterImage: "",
    bannerPhoneImage: "",
    bannerQrImage: "",
  });
  const [openSection, setOpenSection] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchCardService() {
      try {
        setLoading(true);
        setError(null);
        const snap = await getDoc(doc(db, "pages", "card_service"));

        if (!isMounted) return;

        if (snap.exists()) {
          const data = snap.data() || {};
          const parsedSections = normalizeSections(data.sections);
          const parsedDocs = Array.isArray(data.documents) ? data.documents : [];

          setPageData({
            pageTitle: data.pageTitle || "",
            infoHeading: data.infoHeading || "",
            documentsHeading: data.documentsHeading || "",
            sections: parsedSections,
            documents: parsedDocs,
            bannerTitle: data.bannerTitle || "",
            bannerDescription: data.bannerDescription || "",
            bannerVideoUrl: data.bannerVideoUrl || "",
            bannerPosterImage: data.bannerPosterImage || "",
            bannerPhoneImage: data.bannerPhoneImage || "",
            bannerQrImage: data.bannerQrImage || "",
          });

          if (parsedSections.length > 0) {
            setOpenSection(parsedSections[0].id);
          }
        }
      } catch (err) {
        if (isMounted) {
          console.error("Failed to fetch card_service from Firestore:", err);
          setError("Տվյալները բեռնելիս սխալ առաջացավ։");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchCardService();

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleSection = (id) => {
    setOpenSection(openSection === id ? null : id);
  };

  return (
    <div className="w-full bg-white text-[#1d1d1f] font-['Noto_Sans_Armenian','Noto_Sans',sans-serif] py-12 space-y-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 space-y-12">
        {pageData.pageTitle && (
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1d1d1f]">
            {pageData.pageTitle}
          </h1>
        )}

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading && (
          <p className="text-sm text-[#6e6e73]">Թարմացվում են տվյալները...</p>
        )}

        {pageData.sections.length > 0 && (
          <div className="space-y-4">
            {pageData.infoHeading && (
              <h3 className="text-lg font-bold tracking-wider text-gray-800 uppercase">
                {pageData.infoHeading}
              </h3>
            )}

            {pageData.sections.map((section) => {
              const isOpen = openSection === section.id;
              return (
                <div
                  key={section.id}
                  className="border border-[#e4d8f4] rounded-2xl overflow-hidden transition-all shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => toggleSection(section.id)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 bg-white hover:bg-[#faf5ff] transition-colors text-left cursor-pointer"
                  >
                    <span className="font-bold text-base sm:text-lg text-[#1d1d1f]">
                      {section.title}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${
                        isOpen ? "rotate-180 bg-[#6a00d1] text-white" : "text-[#6a00d1]"
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 bg-white border-t border-gray-100 space-y-3 text-gray-700 text-sm sm:text-base leading-relaxed">
                      {section.content.map((paragraph, idx) => (
                        <p key={idx} className="text-gray-700">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {pageData.documents.length > 0 && (
          <div className="space-y-6 pt-6">
            {pageData.documentsHeading && (
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1d1d1f]">
                {pageData.documentsHeading}
              </h2>
            )}

            <div className="space-y-3">
              {pageData.documents.map((docItem, index) => (
                <a
                  key={index}
                  href={docItem.link || "#"}
                  className="flex items-center justify-between p-4 sm:p-5 bg-[#f9f9fb] hover:bg-[#f2ecfa] border border-gray-100 rounded-2xl transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#f0e6fa] text-[#6a00d1] flex items-center justify-center flex-shrink-0 group-hover:bg-[#6a00d1] group-hover:text-white transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <span className="font-semibold text-sm sm:text-base text-[#1d1d1f] group-hover:text-[#6a00d1] transition-colors">
                      {docItem.title}
                    </span>
                  </div>

                  <div className="text-[#6a00d1] p-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {(pageData.bannerTitle || pageData.bannerDescription || pageData.bannerVideoUrl) && (
        <div className="relative w-full bg-[#5D00C6] text-white overflow-hidden rounded-tr-[100px] py-14 px-6 md:px-16 font-sans mt-16 shadow-lg">
          <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex items-end justify-center lg:justify-start w-full lg:w-[58%] gap-6 sm:gap-8">
              <div className="relative w-full max-w-[540px] aspect-[16/10] bg-[#1a1a1a] rounded-t-xl p-2.5 pb-0 shadow-2xl border-t border-x border-gray-700 z-10 shrink-0">
                <div className="relative w-full h-full bg-black overflow-hidden rounded-t-md group cursor-pointer">
                  {!isPlaying ? (
                    <div
                      className="relative w-full h-full flex items-center justify-center bg-cover bg-center"
                      style={{ backgroundImage: pageData.bannerPosterImage ? `url('${pageData.bannerPosterImage}')` : "none" }}
                      onClick={() => setIsPlaying(true)}
                    >
                      <div className="w-14 h-14 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center transition-transform transform group-hover:scale-110 shadow-lg border border-white/50">
                        <div className="w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-l-[14px] border-l-white ml-1"></div>
                      </div>
                    </div>
                  ) : (
                    <iframe
                      src={pageData.bannerVideoUrl}
                      title="Evoca Video"
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  )}
                </div>

                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[110%] h-3 bg-[#d1d5db] rounded-b-lg shadow-md flex justify-center items-center">
                  <div className="w-16 h-1 bg-[#9ca3af] rounded-full"></div>
                </div>
              </div>

              {pageData.bannerPhoneImage && (
                <div className="w-24 sm:w-28 md:w-32 mb-2 z-20 shrink-0 drop-shadow-2xl">
                  <img
                    src={pageData.bannerPhoneImage}
                    alt="Evoca Mobile App"
                    className="w-full h-auto rounded-2xl border-[3px] border-gray-900 shadow-2xl"
                  />
                </div>
              )}
            </div>

            <div className="w-full lg:w-[38%] space-y-6 text-left">
              {pageData.bannerTitle && (
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-wide">
                  {pageData.bannerTitle}
                </h2>
              )}

              {pageData.bannerDescription && (
                <p className="text-sm sm:text-base text-gray-100 leading-relaxed font-normal">
                  {pageData.bannerDescription}
                </p>
              )}

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pt-2">
                {pageData.bannerQrImage && (
                  <div className="bg-white p-2 rounded-xl shadow-lg">
                    <img
                      src={pageData.bannerQrImage}
                      alt="QR Code"
                      className="w-20 h-20 object-contain"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <span className="text-xs text-gray-200 block font-medium">
                    Ներբեռնել հավելվածները՝
                  </span>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <a href="#" className="hover:opacity-80 transition">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-9" />
                    </a>
                    <a href="#" className="hover:opacity-80 transition">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-9" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}