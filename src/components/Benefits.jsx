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
} from "lucide-react";

const generateCaptcha = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export default function Benefits() {
  const [benefits, setBenefits] = useState([]);
  const [loading, setLoading] = useState(true);

  const [captchaCode, setCaptchaCode] = useState("CP1D3W");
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

  // Բերում ենք առավելությունները Firestore-ից (career_benefits)
  useEffect(() => {
    const fetchBenefits = async () => {
      try {
        const q = query(
          collection(db, "career_benefits"),
          orderBy("order", "asc")
        );
        const querySnapshot = await getDocs(q);
        const items = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setBenefits(items);
      } catch (err) {
        console.error("Error fetching benefits:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBenefits();
  }, []);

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

  // Դիմումի ուղարկում Firestore (career_applications)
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

    if (formData.captchaInput.trim().toUpperCase() !== captchaCode) {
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
        page: "benefits",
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
      <section className="relative w-full h-[360px] md:h-[460px] bg-[#fcf27c] overflow-hidden">
        <img
          src="https://www.evoca.am/images-cache/menu/1/16194612394395/1920x634.jpg"
          alt="Առավելություններ"
          className="w-full h-full object-cover object-center"
        />

        <div className="absolute inset-x-0 bottom-0">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6">
            <div className="bg-[#f5f5f5]/95 backdrop-blur-sm max-w-[540px] rounded-t-xl px-8 py-9 md:px-12 md:py-11">
              <h1 className="text-[28px] md:text-[36px] font-bold text-[#1f1f1f] mb-4">
                Առավելություններ
              </h1>
              <p className="text-[14px] md:text-[15px] text-[#333333] leading-relaxed">
                Միացի՛ր թիմին, որի ամենամեծ ակտիվը ներգրավված և երջանիկ
                աշխատակիցներն են։
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid Section */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-6 py-16 md:py-20">
        <h2 className="text-[26px] md:text-[32px] font-bold text-[#222222] pb-5 border-b border-gray-200 mb-14">
          Մեր առավելությունները
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {[...Array(6)].map((_, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center animate-pulse px-4"
              >
                <div className="w-[100px] h-[100px] rounded-full bg-gray-200 mb-6" />
                <div className="h-4 w-48 bg-gray-200 rounded mb-2" />
                <div className="h-4 w-32 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {benefits.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center text-center px-4"
              >
                <div className="w-[100px] h-[100px] md:w-[110px] md:h-[110px] flex items-center justify-center mb-6">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="text-[15px] font-medium text-[#222222] leading-relaxed max-w-[280px]">
                  {item.title}
                </p>
              </div>
            ))}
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
