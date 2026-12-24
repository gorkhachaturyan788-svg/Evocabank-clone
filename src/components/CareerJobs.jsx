import React, { useState, useEffect, useMemo } from "react";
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
  Trophy,
  Target,
  Rocket,
  HeartHandshake,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  X,
  User,
  Mail,
  Globe,
  Upload,
  RefreshCw,
  ChevronDown,
} from "lucide-react";

const PAGE_SIZE = 8;

const generateCaptcha = () => {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const renderTeamTraitIcon = (orderVal) => {
  const key = String(orderVal || "");
  if (key === "1") return <Trophy className="w-12 h-12 text-[#6c17d9]" />;
  if (key === "2") return <Target className="w-12 h-12 text-[#6c17d9]" />;
  if (key === "3") return <Rocket className="w-12 h-12 text-[#6c17d9]" />;
  if (key === "4") return <HeartHandshake className="w-12 h-12 text-[#6c17d9]" />;
  return <Lightbulb className="w-12 h-12 text-[#6c17d9]" />;
};

export default function CareerJobs() {
  const [traits, setTraits] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [captchaCode, setCaptchaCode] = useState("EV7K9P");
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [traitsSnap, jobsSnap] = await Promise.all([
          getDocs(query(collection(db, "career_team_traits"), orderBy("order", "asc"))),
          getDocs(query(collection(db, "career_jobs"), orderBy("order", "asc"))),
        ]);

        setTraits(
          traitsSnap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }))
        );
        setJobs(
          jobsSnap.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          }))
        );
      } catch (err) {
        console.error("Error fetching career jobs data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const totalPages = Math.max(1, Math.ceil(jobs.length / PAGE_SIZE));

  const paginatedJobs = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return jobs.slice(start, start + PAGE_SIZE);
  }, [jobs, currentPage]);

  const openJobModal = (job) => {
    setSelectedJob(job);
    setShowApplyForm(false);
    setSubmitted(false);
    setError("");
  };

  const closeJobModal = () => {
    setSelectedJob(null);
    setShowApplyForm(false);
    setSubmitted(false);
    setError("");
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

  const handleApplySubmit = async (e) => {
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
        jobId: selectedJob?.id || "",
        jobTitle: selectedJob?.title || "",
        page: "jobs_vacancies",
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        facebook: "",
        linkedin: "",
        coverLetter: "",
        captchaInput: "",
      });
      setFiles([]);
    } catch (err) {
      console.error("Error submitting job application:", err);
      setError("Տեղի է ունեցել սխալ։ Խնդրում ենք կրկին փորձել:");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white text-[#222222]">
      {/* Hero */}
      <section className="relative w-full h-[360px] md:h-[460px] bg-[#5c16c5] overflow-hidden">
        <img
          src="https://www.evoca.am/images-cache/menu/1/16194611253542/1920x634.jpg"
          alt="Աշխատանք Evoca-ում"
          className="w-full h-full object-cover object-center"
        />

        <div className="absolute inset-x-0 bottom-0">
          <div className="max-w-[1200px] mx-auto px-4 md:px-6">
            <div className="bg-[#f5f5f5]/95 backdrop-blur-sm max-w-[540px] rounded-t-xl px-8 py-9 md:px-12 md:py-12">
              <h1 className="text-[28px] md:text-[36px] font-bold text-[#1f1f1f]">
                Աշխատանք Evoca-ում
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Բաժին 1․ Ինչպիսի թիմակից ենք մենք փնտրում ? */}
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 py-16 md:py-20">
        <h2 className="text-[26px] md:text-[32px] font-bold text-[#222222] pb-5 border-b border-gray-200 mb-14">
          Ինչպիսի թիմակից ենք մենք փնտրում ?
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {[...Array(5)].map((_, idx) => (
              <div key={idx} className="flex flex-col items-center animate-pulse">
                <div className="w-16 h-16 rounded-full bg-gray-200 mb-4" />
                <div className="h-4 w-40 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {traits.map((trait) => (
              <div
                key={trait.id}
                className="flex flex-col items-center text-center px-3"
              >
                <div className="w-24 h-24 flex items-center justify-center mb-4">
                  {trait.icon ? (
                    <img
                      src={trait.icon}
                      alt={trait.title}
                      className="w-20 h-20 object-contain"
                    />
                  ) : (
                    renderTeamTraitIcon(trait.order)
                  )}
                </div>
                <p className="text-[15px] md:text-[16px] font-semibold text-[#222222] leading-snug max-w-[270px]">
                  {trait.title}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Բաժին 2․ Բաց մի թող քո նոր հնարավորությունը */}
      <section className="max-w-[1140px] mx-auto px-4 md:px-6 pb-24">
        <h2 className="text-[26px] md:text-[32px] font-bold text-[#222222] mb-2">
          Բաց մի թող քո նոր հնարավորությունը
        </h2>
        <p className="text-[14px] md:text-[15px] text-[#333333] mb-10">
          {jobs.length} աշխատատեղ
        </p>

        {loading ? (
          <div className="space-y-6">
            {[...Array(4)].map((_, idx) => (
              <div
                key={idx}
                className="h-[170px] rounded-2xl bg-gray-100 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="space-y-7">
            {paginatedJobs.map((job) => (
              <div
                key={job.id}
                className="relative bg-white rounded-2xl border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.06)] px-7 pt-7 pb-14 sm:px-9 sm:pt-8 sm:pb-9 overflow-hidden"
              >
                <h3 className="text-[19px] md:text-[22px] font-bold text-[#222222] mb-5">
                  {job.title}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-[270px_1fr] gap-y-2.5 text-[14px] md:text-[15px]">
                  {job.deadline && (
                    <>
                      <span className="text-[#444444]">
                        Փաստաթղթերի ներկայացման վերջնաժամկետ
                      </span>
                      <span className="font-bold text-[#222222]">
                        {job.deadline}
                      </span>
                    </>
                  )}

                  {job.schedule && (
                    <>
                      <span className="text-[#444444]">Աշխատանքային գրաֆիկ</span>
                      <span className="font-bold text-[#222222]">
                        {job.schedule}
                      </span>
                    </>
                  )}

                  {job.location && (
                    <>
                      <span className="text-[#444444]">Աշխատանքի վայր</span>
                      <span className="font-bold text-[#222222]">
                        {job.location}
                      </span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => openJobModal(job)}
                  className="mt-6 sm:mt-0 sm:absolute sm:bottom-0 sm:right-0 bg-[#6c17d9] hover:bg-[#5811b5] text-white text-[13px] md:text-[14px] font-semibold px-7 py-3.5 rounded-tl-2xl transition-colors cursor-pointer"
                >
                  Տեսնել մանրամասն և դիմել
                </button>
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-6 mt-14">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="p-2 text-[#6c17d9] disabled:text-gray-300 cursor-pointer disabled:cursor-not-allowed"
              aria-label="Նախորդ էջ"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                (pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-9 h-9 rounded-full text-[14px] font-bold transition-colors cursor-pointer ${
                      currentPage === pageNum
                        ? "bg-[#6c17d9] text-white"
                        : "text-[#222222] hover:bg-purple-50"
                    }`}
                  >
                    {pageNum}
                  </button>
                )
              )}
            </div>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="p-2 text-[#6c17d9] disabled:text-gray-300 cursor-pointer disabled:cursor-not-allowed"
              aria-label="Հաջորդ էջ"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </section>

      {/* Job Details & Apply Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-[680px] w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 relative shadow-2xl">
            <button
              type="button"
              onClick={closeJobModal}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 cursor-pointer"
              aria-label="Փակել"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>

            <h3 className="text-[22px] font-bold text-[#222222] pr-10 mb-4">
              {selectedJob.title}
            </h3>

            <div className="space-y-2 text-[14px] text-[#333333] mb-6 pb-5 border-b border-gray-200">
              {selectedJob.deadline && (
                <p>
                  <span className="text-gray-500">Վերջնաժամկետ՝ </span>
                  <strong className="text-[#222222]">{selectedJob.deadline}</strong>
                </p>
              )}
              {selectedJob.schedule && (
                <p>
                  <span className="text-gray-500">Աշխատանքային գրաֆիկ՝ </span>
                  <strong className="text-[#222222]">{selectedJob.schedule}</strong>
                </p>
              )}
              {selectedJob.location && (
                <p>
                  <span className="text-gray-500">Աշխատանքի վայր՝ </span>
                  <strong className="text-[#222222]">{selectedJob.location}</strong>
                </p>
              )}
            </div>

            {selectedJob.description && (
              <div className="text-[14px] text-[#333333] leading-relaxed whitespace-pre-line mb-6">
                {selectedJob.description}
              </div>
            )}

            {!showApplyForm ? (
              <button
                type="button"
                onClick={() => setShowApplyForm(true)}
                className="w-full h-[46px] bg-[#6c17d9] hover:bg-[#5912b5] text-white font-semibold rounded-full transition-colors cursor-pointer"
              >
                Դիմել այս աշխատատեղի համար
              </button>
            ) : submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-5 text-center">
                <p className="font-semibold mb-1">
                  Շնորհակալություն, Ձեր դիմումն ուղարկված է։
                </p>
                <p className="text-[13px]">
                  Մենք կուսումնասիրենք այն և կկապվենք Ձեզ հետ։
                </p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold mb-1">
                      Անուն <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full h-[42px] pl-9 pr-3 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold mb-1">
                      Ազգանուն <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full h-[42px] pl-9 pr-3 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold mb-1">
                      Հեռախոսահամար <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center h-[42px] border border-gray-300 rounded-md overflow-hidden">
                      <div className="flex items-center gap-1 px-2.5 bg-white border-r border-gray-200 h-full text-[13px]">
                        <span>🇦🇲</span>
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
                    <label className="block text-[13px] font-semibold mb-1">
                      Էլ. հասցե
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full h-[42px] pl-9 pr-3 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold mb-1">
                      Facebook հղում
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="url"
                        name="facebook"
                        value={formData.facebook}
                        onChange={handleChange}
                        className="w-full h-[42px] pl-9 pr-3 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[13px] font-semibold mb-1">
                      LinkedIn հղում
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="url"
                        name="linkedin"
                        value={formData.linkedin}
                        onChange={handleChange}
                        className="w-full h-[42px] pl-9 pr-3 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-semibold mb-1">
                    Ուղեկցող նամակ
                  </label>
                  <textarea
                    name="coverLetter"
                    rows={3}
                    value={formData.coverLetter}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-md text-[14px] focus:outline-none focus:border-[#6c17d9]"
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-semibold mb-1">
                    Ռեզյումե <span className="text-red-500">*</span>
                  </label>
                  <label className="flex items-center justify-between w-full px-3.5 py-3 border border-dashed border-gray-300 rounded-md cursor-pointer hover:border-[#6c17d9]">
                    <span className="text-[13px] text-[#333333]">
                      {files.length > 0
                        ? files.map((f) => f.name).join(", ")
                        : "Կցել ֆայլը / ֆայլերը"}
                    </span>
                    <Upload className="w-4 h-4 text-gray-500" />
                    <input
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-[13px] font-semibold mb-1">
                    Ստուգման ծածկագիր <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      name="captchaInput"
                      value={formData.captchaInput}
                      onChange={handleChange}
                      className="flex-1 h-[40px] px-3 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#6c17d9]"
                    />
                    <div className="px-4 h-[40px] border border-gray-200 rounded bg-[#fafafa] flex items-center font-mono tracking-[0.18em] font-semibold select-none">
                      {captchaCode}
                    </div>
                    <button
                      type="button"
                      onClick={handleRefreshCaptcha}
                      className="p-2 text-gray-700 hover:text-[#6c17d9] cursor-pointer"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="text-red-500 text-[13px] font-medium">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-[46px] bg-[#6c17d9] hover:bg-[#5912b5] disabled:opacity-60 text-white font-semibold rounded-full transition-colors cursor-pointer"
                >
                  {submitting ? "Ուղարկվում է..." : "Ուղարկել դիմումը"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
