import React, { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  addDoc,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import {
  ChevronUp,
  ChevronDown,
  User,
  Mail,
  Globe,
  Upload,
  RefreshCw,
} from "lucide-react";

const UNIVERSITIES = [
  "Երևանի պետական համալսարան",
  "Հայաստանի ամերիկյան համալսարան",
  "Հայաստանի պետական տնտեսագիտական համալսարան",
  "Հայ-Ռուսական /Սլավոնական/ պետական համալսարան",
];

const generateCaptcha = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export default function Internship() {
  const [partners, setPartners] = useState([]);
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openStepIds, setOpenStepIds] = useState({});

  const [captchaCode, setCaptchaCode] = useState("7C1XKA");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    university: UNIVERSITIES[0],
    facebook: "",
    linkedin: "",
    coverLetter: "",
    captchaInput: "",
  });
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [partnersSnap, stepsSnap] = await Promise.all([
          getDocs(
            query(
              collection(db, "career_internship_partners"),
              orderBy("order", "asc")
            )
          ),
          getDocs(
            query(
              collection(db, "career_internship_steps"),
              orderBy("order", "asc")
            )
          ),
        ]);

        const loadedPartners = partnersSnap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
        const loadedSteps = stepsSnap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));

        setPartners(loadedPartners);
        setSteps(loadedSteps);

        if (loadedSteps.length > 0) {
          setOpenStepIds({ [loadedSteps[0].id]: true });
        }
      } catch (err) {
        console.error("Error fetching internship data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const toggleStep = (id) => {
    setOpenStepIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleFileChange = (e) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleRefreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setFormData((prev) => ({ ...prev, captchaInput: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.phone.trim() ||
      !formData.university ||
      files.length === 0
    ) {
      setError("Խնդրում ենք լրացնել բոլոր պարտադիր դաշտերը (*):");
      return;
    }

    if (
      formData.captchaInput.trim().toUpperCase() !== captchaCode.toUpperCase()
    ) {
      setError("Ստուգման ծածկագիրը սխալ է:");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      await addDoc(collection(db, "career_applications"), {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        phone: `+374${formData.phone.trim()}`,
        email: formData.email.trim(),
        university: formData.university,
        facebook: formData.facebook.trim(),
        linkedin: formData.linkedin.trim(),
        coverLetter: formData.coverLetter.trim(),
        fileNames: files.map((f) => f.name),
        page: "internship",
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        university: UNIVERSITIES[0],
        facebook: "",
        linkedin: "",
        coverLetter: "",
        captchaInput: "",
      });
      setFiles([]);
    } catch (err) {
      console.error("Error submitting internship application:", err);
      setError("Տեղի է ունեցել սխալ։ Խնդրում ենք կրկին փորձել:");
    } finally {
      setSubmitting(false);
    }
  };

  const universityOptions =
    partners.length > 0 ? partners.map((p) => p.name) : UNIVERSITIES;

  return (
    <div className="w-full bg-white text-[#222222]">
      {/* Hero Section */}
      <section className="relative w-full h-[360px] md:h-[460px] bg-[#f3d6de] overflow-hidden">
        <img
          src="https://www.evoca.am/images-cache/menu/1/1619460987097/1920x634.jpg"
          alt="Ուսումնական պրակտիկա"
          className="w-full h-full object-cover object-center"
        />

        <div className="absolute inset-x-0 bottom-0">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6">
            <div className="bg-[#f5f5f5]/95 backdrop-blur-sm max-w-[560px] rounded-t-xl px-8 py-8 md:px-11 md:py-10">
              <h1 className="text-[28px] md:text-[36px] font-bold text-[#1f1f1f] mb-3">
                Ուսումնական պրակտիկա
              </h1>
              <p className="text-[13px] md:text-[14px] text-[#333333] leading-relaxed">
                Evocabank-ն, առանձնահատուկ ուշադրություն դարձնելով
                երիտասարդության զարգացմանը և նրանց համար հնարավորություններ
                ստեղծելուն, պարբերաբար կազմակերպում է ուսումնական պրակտիկաներ՝
                համագործակցելով հայաստանյան առաջատար բուհերի հետ:
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Universities Section */}
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 py-16 md:py-20">
        <h2 className="text-[24px] md:text-[30px] font-bold text-[#222222] pb-5 border-b border-gray-200 mb-14 max-w-[820px]">
          Համալսարանական պրակտիկայի շրջանակներում մենք համագործակցում ենք
          հետևյալ ԲՈՒՀերի հետ՝
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[...Array(4)].map((_, idx) => (
              <div key={idx} className="flex flex-col items-center animate-pulse">
                <div className="w-20 h-20 rounded-full bg-gray-200 mb-4" />
                <div className="h-4 w-36 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="flex flex-col items-center text-center px-2"
              >
                <div className="w-24 h-24 flex items-center justify-center mb-4">
                  {partner.logo && (
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  )}
                </div>
                <p className="text-[14px] md:text-[15px] text-[#222222] leading-snug max-w-[230px]">
                  {partner.name}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Internship Steps Accordion Section */}
      <section className="max-w-[1000px] mx-auto px-4 md:px-6 pb-20">
        <h2 className="text-[24px] md:text-[30px] font-bold text-[#222222] text-center mb-12">
          Ուսումնական պրակտիկայի փուլեր
        </h2>

        {loading ? (
          <div className="space-y-6">
            {[...Array(5)].map((_, idx) => (
              <div
                key={idx}
                className="h-20 rounded-xl bg-gray-100 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="relative">
            {steps.map((step, index) => {
              const isOpen = !!openStepIds[step.id];
              const isLast = index === steps.length - 1;

              return (
                <div key={step.id} className="relative">
                  <div className="rounded-xl border border-[#6c17d9] bg-white shadow-[0_8px_24px_rgba(108,23,217,0.06)] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleStep(step.id)}
                      className="w-full flex items-center text-left cursor-pointer"
                    >
                      <div className="w-16 sm:w-20 self-stretch bg-[#e9d8fd] flex items-center justify-center shrink-0">
                        <span className="w-9 h-9 rounded-full bg-[#6c17d9] text-white font-bold text-[15px] flex items-center justify-center">
                          {step.stepNumber || step.order || index + 1}
                        </span>
                      </div>

                      <div className="flex-1 flex items-center justify-between px-5 sm:px-7 py-5">
                        <span className="text-[16px] sm:text-[18px] font-semibold text-[#222222]">
                          {step.title}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-[#6c17d9] shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-[#6c17d9] shrink-0" />
                        )}
                      </div>
                    </button>

                    {isOpen && step.description && (
                      <div className="px-6 sm:px-10 py-6 border-t border-gray-100 text-[14px] sm:text-[15px] text-[#333333] leading-relaxed">
                        {step.description}
                      </div>
                    )}
                  </div>

                  {!isLast && (
                    <div className="flex justify-start pl-[39px] sm:pl-[47px] py-2">
                      <div className="h-9 border-l-2 border-dotted border-gray-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Internship Application Form Section */}
      <section className="max-w-[920px] mx-auto px-4 md:px-6 pb-24">
        <div className="bg-white rounded-2xl border border-[#e7dcfa] shadow-[0_12px_36px_rgba(108,23,217,0.08)] px-6 py-10 sm:px-14 sm:py-12">
          <h2 className="text-[24px] md:text-[30px] font-bold text-[#6c17d9] text-center mb-4">
            Ուսումնական պրակտիկայի դիմում-հայտ
          </h2>
          <p className="text-[14px] text-[#333333] text-center mb-10">
            Եթե ցանկանում ես անցնել ուսումնական պրակտիկա{" "}
            <span className="text-[#6c17d9] font-semibold">Evoca</span>-ում,
            կարող ես ուղարկել դիմում՝ կցելով ինքնակենսագրականը:
          </p>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-6 text-center">
              <p className="font-semibold text-[16px] mb-1">
                Շնորհակալություն, Ձեր դիմում-հայտն ուղարկված է։
              </p>
              <p className="text-[14px]">
                Մենք կուսումնասիրենք այն և կկապվենք Ձեզ հետ։
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[13px] font-semibold mb-2">
                  Անուն <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full h-[44px] pl-10 pr-3.5 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-2">
                  Ազգանուն <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full h-[44px] pl-10 pr-3.5 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-2">
                  Հեռախոսահամար <span className="text-red-500">*</span>
                </label>
                <div className="flex items-center h-[44px] border border-gray-300 rounded-md overflow-hidden">
                  <div className="flex items-center gap-1.5 px-3 bg-white border-r border-gray-200 h-full text-[13px]">
                    <span>🇦🇲</span>
                    <span className="font-medium">+374</span>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full h-full px-3.5 text-[14px] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-2">
                  Էլ. հասցե
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full h-[44px] pl-10 pr-3.5 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-3">
                  ԲՈՒՀ <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                  {universityOptions.map((uni) => (
                    <label
                      key={uni}
                      className="flex items-center gap-2.5 text-[14px] text-[#333333] cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="university"
                        value={uni}
                        checked={formData.university === uni}
                        onChange={handleChange}
                        className="w-4 h-4 accent-[#6c17d9]"
                      />
                      <span>{uni}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-2">
                  Facebook սոց. կայքում անձնական էջի հղում
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    name="facebook"
                    value={formData.facebook}
                    onChange={handleChange}
                    className="w-full h-[44px] pl-10 pr-3.5 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-2">
                  LinkedIn սոց. կայքում անձնական էջի հղում
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    className="w-full h-[44px] pl-10 pr-3.5 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-2">
                  Ուղեկցող նամակ
                </label>
                <textarea
                  name="coverLetter"
                  rows={4}
                  value={formData.coverLetter}
                  onChange={handleChange}
                  className="w-full p-3.5 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-2">
                  Վերբեռնեք Ձեր ռեզյումեն <span className="text-red-500">*</span>
                </label>
                <label className="flex items-center justify-between w-full px-4 py-4 border border-dashed border-gray-300 rounded-md cursor-pointer hover:border-[#6c17d9]">
                  <span className="text-[13px] text-[#333333]">
                    {files.length > 0
                      ? files.map((f) => f.name).join(", ")
                      : "Կցել ֆայլը / ֆայլերը"}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                    <Upload className="w-4 h-4 text-gray-600" />
                  </span>
                  <input
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-2">
                  Ստուգման ծածկագիր <span className="text-red-500">*</span>
                </label>
                <div className="w-[240px] border border-gray-200 rounded-md p-3 bg-white">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <input
                      type="text"
                      name="captchaInput"
                      placeholder="Մուտքագրեք ծածկագիրը"
                      value={formData.captchaInput}
                      onChange={handleChange}
                      className="w-full h-[36px] px-2.5 border border-gray-300 rounded text-[12px] focus:outline-none focus:border-[#6c17d9]"
                    />
                    <button
                      type="button"
                      onClick={handleRefreshCaptcha}
                      className="p-1.5 text-gray-600 hover:text-[#6c17d9] cursor-pointer"
                      aria-label="Թարմացնել ծածկագիրը"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="h-[46px] border border-gray-200 rounded bg-[#fafafa] flex items-center justify-center font-mono text-[22px] tracking-[0.18em] font-bold italic line-through select-none">
                    {captchaCode}
                  </div>
                </div>
              </div>

              {error && (
                <p className="text-red-500 text-[13px] font-medium">{error}</p>
              )}

              <div className="pt-2 flex justify-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-[240px] h-[46px] bg-[#6c17d9] hover:bg-[#5912b5] disabled:opacity-60 text-white font-semibold rounded-full transition-colors cursor-pointer"
                >
                  {submitting ? "Ուղարկվում է..." : "Ուղարկել դիմումը"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
