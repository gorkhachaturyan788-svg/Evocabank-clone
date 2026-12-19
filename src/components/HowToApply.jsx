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
  User,
  Mail,
  Globe,
  Upload,
  RefreshCw,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const generateCaptcha = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export default function HowToApply() {
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);

  const [captchaCode, setCaptchaCode] = useState("2ZBv9X");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    facebook: "",
    linkedin: "",
    coverLetter: "",
    captchaInput: "",
  });
  const [files, setFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Բերում ենք փուլերը Firestore-ից (career_application_steps)
  useEffect(() => {
    const fetchSteps = async () => {
      try {
        const q = query(
          collection(db, "career_application_steps"),
          orderBy("order", "asc")
        );
        const querySnapshot = await getDocs(q);
        const items = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setSteps(items);
        if (items.length > 0) {
          setOpenId(items[0].id);
        }
      } catch (err) {
        console.error("Error fetching application steps:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSteps();
  }, []);

  const toggleStep = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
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
      files.length === 0
    ) {
      setError("Խնդրում ենք լրացնել բոլոր պարտադիր դաշտերը (*):");
      return;
    }

    if (formData.captchaInput.trim().toUpperCase() !== captchaCode.toUpperCase()) {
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
        facebook: formData.facebook.trim(),
        linkedin: formData.linkedin.trim(),
        coverLetter: formData.coverLetter.trim(),
        fileNames: files.map((f) => f.name),
        page: "how-to-apply",
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
    } catch (err) {
      console.error("Error submitting application:", err);
      setError("Տեղի է ունեցել սխալ։ Խնդրում ենք կրկին փորձել:");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white text-[#222222]">
      {/* Hero Section */}
      <section className="relative w-full h-[360px] md:h-[460px] bg-gradient-to-r from-[#e9c5f2] via-[#f5d5ed] to-[#e9c4f2] overflow-hidden">
        {/* Decorative geometric shapes matching the screenshot */}
        <div className="hidden md:block absolute -top-12 left-32 w-48 h-28 rounded-b-full bg-[#6ec6f5]" />
        <div className="hidden md:block absolute top-3 right-52 w-14 h-14 border-4 border-[#9cc9f7] rotate-12" />
        <div className="hidden md:block absolute top-44 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-b-[32px] border-b-[#f6d83b] rotate-90" />
        <div className="hidden md:block absolute top-20 left-[44%] w-[420px] h-[3px] bg-[#f6d83b] -rotate-[24deg] origin-left" />
        <div className="hidden md:block absolute bottom-28 left-[58%] w-[360px] h-[3px] bg-[#f6d83b] -rotate-[24deg] origin-left" />
        <div className="hidden md:block absolute top-44 right-12 w-16 h-16 border-4 border-[#9cc9f7] rotate-45" />

        <div className="relative z-10 h-full max-w-[1200px] mx-auto px-4 md:px-6 flex items-end">
          <div className="bg-[#f3f2f7] max-w-[540px] w-full rounded-t-xl px-8 py-9 md:px-12 md:py-12">
            <h1 className="text-[26px] md:text-[34px] font-bold text-[#1f1f1f] leading-snug">
              Ինչպես ընդունվել
              <br />
              աշխատանքի Evocabank-ում
            </h1>
          </div>
        </div>
      </section>

      {/* Steps Accordion Section */}
      <section className="max-w-[920px] mx-auto px-4 md:px-6 py-16 md:py-20">
        <h2 className="text-[26px] md:text-[32px] font-bold text-[#222222] text-center mb-12">
          Աշխատանքի ընդունվելու փուլեր
        </h2>

        {loading ? (
          <div className="space-y-6">
            {[...Array(5)].map((_, idx) => (
              <div
                key={idx}
                className="h-[72px] rounded-xl bg-gray-100 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col">
            {steps.map((step, index) => {
              const isOpen = openId === step.id;
              const isLast = index === steps.length - 1;

              return (
                <React.Fragment key={step.id}>
                  <div
                    className={`rounded-xl border overflow-hidden transition-all ${
                      isOpen
                        ? "border-[#6c17d9] shadow-[0_6px_24px_rgba(108,23,217,0.08)]"
                        : "border-gray-200 shadow-[0_4px_16px_rgba(0,0,0,0.04)]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleStep(step.id)}
                      className="w-full flex items-stretch text-left bg-white cursor-pointer"
                    >
                      {/* Step Number Badge */}
                      <div className="w-[74px] sm:w-[86px] bg-[#dfd0ff] flex items-center justify-center shrink-0">
                        <span className="w-10 h-10 rounded-full bg-[#6c17d9] text-white font-bold text-[16px] flex items-center justify-center">
                          {step.stepNumber || step.order}
                        </span>
                      </div>

                      {/* Step Title */}
                      <div className="flex-1 flex items-center justify-between gap-4 px-6 py-6">
                        <span className="text-[16px] md:text-[18px] font-bold text-[#222222]">
                          {step.title}
                        </span>
                        <span className="text-[#6c17d9] shrink-0">
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </span>
                      </div>
                    </button>

                    {isOpen && step.description && (
                      <div className="px-6 sm:px-[86px] pb-7 pt-3 bg-white text-[14px] md:text-[15px] text-[#333333] leading-relaxed whitespace-pre-line">
                        {step.description}
                      </div>
                    )}
                  </div>

                  {/* Dotted Connector Line between steps */}
                  {!isLast && (
                    <div className="pl-[36px] sm:pl-[42px] py-2">
                      <div className="h-9 border-l-2 border-dotted border-gray-300" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}
      </section>

      {/* Application Form Section */}
      <section className="max-w-[920px] mx-auto px-4 md:px-6 pt-6 pb-24">
        <h2 className="text-[26px] md:text-[32px] font-bold text-[#6c17d9] mb-8">
          Դառնալ թիմի անդամ
        </h2>

        <p className="text-center text-[15px] md:text-[16px] text-[#222222] leading-relaxed mb-10">
          Եթե ցանկանում ես միանալ{" "}
          <span className="text-[#6c17d9] font-semibold">EvocaTEAM</span>-ին,
          <br className="hidden sm:block" /> կարող ես ուղարկել դիմում՝ կցելով
          ինքնակենսագրականը։
        </p>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-6 text-center">
            <p className="font-semibold text-[16px] mb-1">
              Շնորհակալություն, Ձեր դիմումն ուղարկված է։
            </p>
            <p className="text-[14px]">
              Մենք կուսումնասիրենք այն և կկապվենք Ձեզ հետ։
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[14px] font-semibold text-[#222222] mb-2">
                Անուն <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full h-[46px] pl-10 pr-4 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-semibold text-[#222222] mb-2">
                Ազգանուն <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full h-[46px] pl-10 pr-4 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-semibold text-[#222222] mb-2">
                Հեռախոսահամար <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center h-[46px] border border-gray-300 rounded-md focus-within:border-[#6c17d9] overflow-hidden">
                <div className="flex items-center gap-1.5 px-3 bg-white border-r border-gray-200 h-full text-[14px] select-none shrink-0">
                  <span className="text-[16px]">🇦🇲</span>
                  <span className="font-medium">+374</span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full h-full px-3 text-[14px] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-semibold text-[#222222] mb-2">
                Էլ. հասցե
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full h-[46px] pl-10 pr-4 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-semibold text-[#222222] mb-2">
                Facebook սոց. կայքում անձնական էջի հղում
              </label>
              <div className="relative">
                <Globe className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  name="facebook"
                  value={formData.facebook}
                  onChange={handleChange}
                  className="w-full h-[46px] pl-10 pr-4 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-semibold text-[#222222] mb-2">
                LinkedIn սոց. կայքում անձնական էջի հղում
              </label>
              <div className="relative">
                <Globe className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  name="linkedin"
                  value={formData.linkedin}
                  onChange={handleChange}
                  className="w-full h-[46px] pl-10 pr-4 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-semibold text-[#222222] mb-2">
                Ուղեկցող նամակ
              </label>
              <textarea
                name="coverLetter"
                rows={4}
                value={formData.coverLetter}
                onChange={handleChange}
                className="w-full p-3.5 border border-gray-300 rounded-md text-[14px] resize-y focus:outline-none focus:border-[#6c17d9]"
              />
            </div>

            <div>
              <label className="block text-[14px] font-semibold text-[#222222] mb-2">
                Վերբեռնեք Ձեր ռեզյումեն <span className="text-red-500">*</span>
              </label>
              <label className="flex items-center justify-between w-full px-4 py-4 border border-dashed border-gray-300 rounded-md cursor-pointer hover:border-[#6c17d9] transition-colors">
                <span className="text-[14px] text-[#333333]">
                  {files.length > 0 ? (
                    files.map((f) => f.name).join(", ")
                  ) : (
                    <>
                      <span className="underline">Կցել ֆայլը</span> / ֆայլերը
                    </>
                  )}
                </span>
                <Upload className="w-5 h-5 text-gray-500" />
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <label className="block text-[14px] font-semibold text-[#222222] mb-2">
                Ստուգման ծածկագիր <span className="text-red-500">*</span>
              </label>
              <div className="max-w-[380px] border border-gray-200 rounded-md p-4 bg-white">
                <p className="text-[13px] font-semibold text-[#222222] mb-3">
                  Մուտքագրեք ծածկագիրը
                </p>
                <div className="flex items-center gap-3 mb-3">
                  <input
                    type="text"
                    name="captchaInput"
                    value={formData.captchaInput}
                    onChange={handleChange}
                    className="w-full h-[40px] px-3 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#6c17d9]"
                  />
                  <button
                    type="button"
                    onClick={handleRefreshCaptcha}
                    className="p-2 text-gray-700 hover:text-[#6c17d9] transition-colors cursor-pointer"
                    title="Թարմացնել ծածկագիրը"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
                <div className="w-full h-[54px] border border-gray-200 rounded flex items-center justify-center relative overflow-hidden select-none bg-[#fafafa]">
                  <span className="text-[24px] font-mono tracking-[0.18em] text-[#111111] font-semibold">
                    {captchaCode}
                  </span>
                  <div className="absolute inset-x-10 h-[1.5px] bg-[#222222]/80 rotate-[-2deg]" />
                  <div className="absolute inset-x-12 h-[1px] bg-[#222222]/60 rotate-[3deg]" />
                </div>
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-[14px] font-medium">{error}</p>
            )}

            <div className="pt-4">
              <button
                type="submit"
                disabled={submitting}
                className="w-full h-[48px] bg-[#6c17d9] hover:bg-[#5912b5] disabled:opacity-60 text-white font-semibold text-[15px] rounded-full transition-colors cursor-pointer"
              >
                {submitting
                  ? "Ուղարկվում է..."
                  : "Ես ուզում եմ աշխատել Evoca-ում :)"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
