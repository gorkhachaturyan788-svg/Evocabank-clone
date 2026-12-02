import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

const INITIAL_BLOG_DATA = {
  categories: [],
  heroPost: null,
  dontMissFeatured: null,
  dontMissGrid: [],
  bestPost: null,
  bottomPosts: [],
};

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [blogData, setBlogData] = useState(INITIAL_BLOG_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchBlogPage() {
      try {
        setLoading(true);
        setError(null);
        const docRef = doc(db, "pages", "blog");
        const snap = await getDoc(docRef);

        if (!isMounted) return;

        if (snap.exists()) {
          const data = snap.data() || {};
          setBlogData({
            categories: Array.isArray(data.categories) ? data.categories : [],
            heroPost: data.heroPost ?? null,
            dontMissFeatured: data.dontMissFeatured ?? null,
            dontMissGrid: Array.isArray(data.dontMissGrid) ? data.dontMissGrid : [],
            bestPost: data.bestPost ?? null,
            bottomPosts: Array.isArray(data.bottomPosts) ? data.bottomPosts : [],
          });
        } else {
          setBlogData(INITIAL_BLOG_DATA);
        }
      } catch (err) {
        if (isMounted) {
          console.error("Failed to fetch blog data from Firestore:", err);
          setError("Տվյալները բեռնելիս սխալ առաջացավ։");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchBlogPage();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    categories,
    heroPost,
    dontMissFeatured,
    dontMissGrid,
    bestPost,
    bottomPosts,
  } = blogData;

  const filteredGrid = useMemo(() => {
    if (!activeCategory) return dontMissGrid;
    return dontMissGrid.filter((post) => post.category === activeCategory);
  }, [activeCategory, dontMissGrid]);

  const filteredBottom = useMemo(() => {
    if (!activeCategory) return bottomPosts;
    return bottomPosts.filter((post) => post.category === activeCategory);
  }, [activeCategory, bottomPosts]);

  const showHero = Boolean(heroPost) && (!activeCategory || heroPost.category === activeCategory);
  const showFeatured =
    Boolean(dontMissFeatured) &&
    (!activeCategory || dontMissFeatured.category === activeCategory);
  const showBest = Boolean(bestPost) && (!activeCategory || bestPost.category === activeCategory);

  return (
    <div className="w-full overflow-x-hidden bg-white font-['Noto_Sans_Armenian','Noto_Sans',Arial,sans-serif] text-[#1d1d1f]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Armenian:wght@400;500;600;700;800&display=swap');
      `}</style>

      {/* ---------- 1. Վերնագիր, ֆիլտրեր և Արխիվ կոճակ ---------- */}
      <section className="mx-auto max-w-[1340px] px-6 pt-10 pb-10 lg:px-10">
        <h1 className="mb-7 text-[34px] font-bold leading-tight text-[#1d1d1f] sm:text-[38px]">
          Բլոգ
        </h1>

        {error && (
          <div className="mb-5 rounded-[6px] border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700">
            {error}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(isSelected ? null : category)}
                  className={`cursor-pointer rounded-full px-5 py-2 text-[14px] font-medium transition-all ${
                    isSelected
                      ? "bg-[#6a00d1] text-white shadow-[0_6px_18px_rgba(106,0,209,0.22)]"
                      : "border border-[#e4e4e7] bg-white text-[#2b3a55] hover:border-[#6a00d1] hover:text-[#6a00d1]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <Link
            to="/blog/archive"
            className="inline-flex items-center gap-2 rounded-full bg-[#f1eafc] px-6 py-2.5 text-[14px] font-semibold text-[#6a00d1] transition-colors hover:bg-[#e5d6fa]"
          >
            <span>Արխիվ</span>
            <span aria-hidden="true">&gt;</span>
          </Link>
        </div>

        {loading && (
          <p className="mt-4 text-[13px] text-[#6e6e73]">Թարմացվում են տվյալները...</p>
        )}
      </section>

      {/* ---------- 2. Hero Բլոկ ---------- */}
      {showHero && (
        <section className="relative w-full py-6">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
            <div className="relative rounded-bl-[44px] bg-[#f4f3f6] px-6 py-12 sm:px-12 lg:px-16 lg:py-14">
              <div className="mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="inline-block h-4 w-3.5 bg-[#2d005c]" aria-hidden="true" />
                    <span className="text-[14px] font-medium text-[#2d005c]">
                      {heroPost.category}
                    </span>
                  </div>

                  <Link to={heroPost.slug} className="group block">
                    <h2 className="mb-4 text-[30px] font-bold leading-[1.2] text-[#1d1d1f] transition-colors group-hover:text-[#6a00d1] sm:text-[34px]">
                      {heroPost.title}
                    </h2>
                  </Link>

                  <p className="mb-8 max-w-[430px] text-[15px] leading-[1.65] text-[#4a4a4f]">
                    {heroPost.excerpt}
                  </p>

                  <div className="text-[13px] font-normal text-[#6e6e73]">{heroPost.date}</div>
                </div>

                <div className="relative lg:col-span-7">
                  <div
                    className="pointer-events-none absolute -top-4 -left-4 z-10 h-9 w-9 border-t-[5px] border-l-[5px] border-[#1d1d1f]"
                    aria-hidden="true"
                  />
                  <Link
                    to={heroPost.slug}
                    className="group block overflow-hidden rounded-[4px] bg-white shadow-[0_14px_34px_rgba(0,0,0,0.08)]"
                  >
                    <img
                      src={heroPost.image}
                      alt={heroPost.title}
                      className="h-[340px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] sm:h-[420px]"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------- 3. «Բաց մի թող» Բաժին ---------- */}
      <section className="mx-auto max-w-[1340px] px-6 pt-12 pb-12 lg:px-10">
        <h2 className="mb-9 text-[44px] font-bold leading-none tracking-[-0.02em] text-[#ececef] sm:text-[64px]">
          Բաց մի թող
        </h2>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {showFeatured && (
            <article className="lg:col-span-6">
              <Link
                to={dontMissFeatured.slug}
                className="group block overflow-hidden rounded-[4px] bg-[#161618]"
              >
                <img
                  src={dontMissFeatured.image}
                  alt={dontMissFeatured.title}
                  className="h-[310px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] sm:h-[385px]"
                />
              </Link>

              <div className="mt-4 flex items-center gap-2.5">
                <span className="inline-block h-3.5 w-[3px] bg-[#2d005c]" aria-hidden="true" />
                <span className="text-[13px] font-medium text-[#2d005c]">
                  {dontMissFeatured.category}
                </span>
              </div>

              <Link to={dontMissFeatured.slug} className="group block">
                <h3 className="mt-2.5 text-[22px] font-bold leading-[1.35] text-[#1d1d1f] transition-colors group-hover:text-[#6a00d1]">
                  {dontMissFeatured.title}
                </h3>
              </Link>

              <p className="mt-3 text-[14px] leading-[1.6] text-[#5c5c62]">
                {dontMissFeatured.excerpt}
              </p>

              <div className="mt-4 text-[12px] text-[#9a9aa0]">{dontMissFeatured.date}</div>
            </article>
          )}

          <div className={showFeatured ? "lg:col-span-6" : "lg:col-span-12"}>
            <div className="grid grid-cols-1 gap-x-7 gap-y-8 sm:grid-cols-2">
              {filteredGrid.map((post, idx) => (
                <article key={post.id || `${post.slug}-${idx}`} className="flex flex-col">
                  <Link
                    to={post.slug}
                    className="group block overflow-hidden rounded-[4px] bg-[#f4f3f6]"
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-[175px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="inline-block h-3.5 w-[3px] bg-[#2d005c]" aria-hidden="true" />
                    <span className="text-[13px] font-medium text-[#2d005c]">{post.category}</span>
                  </div>

                  <Link to={post.slug} className="group block">
                    <h3 className="mt-2 text-[17px] font-bold leading-[1.35] text-[#1d1d1f] transition-colors group-hover:text-[#6a00d1]">
                      {post.title}
                    </h3>
                  </Link>

                  <div className="mt-auto pt-2.5 text-[12px] text-[#a6a6ac]">{post.date}</div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 4. «Լավագույն» Բաժին ---------- */}
      {showBest && (
        <section className="mx-auto max-w-[1340px] px-6 pt-6 pb-14 lg:px-10">
          <h2 className="mb-8 text-[44px] font-bold leading-none tracking-[-0.02em] text-[#ececef] sm:text-[64px]">
            Լավագույն
          </h2>

          <div className="rounded-[6px] bg-[#f4f3f6] p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="relative lg:col-span-6">
                <Link
                  to={bestPost.slug}
                  className="group block overflow-hidden rounded-[4px] bg-[#4b1285] shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
                >
                  <img
                    src={bestPost.image}
                    alt={bestPost.title}
                    className="h-[290px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] sm:h-[340px]"
                  />
                </Link>
                <div
                  className="pointer-events-none absolute -right-4 -bottom-4 z-10 h-8 w-8 border-r-[5px] border-b-[5px] border-[#1d1d1f]"
                  aria-hidden="true"
                />
              </div>

              <div className="lg:col-span-6 lg:pl-4">
                <div className="mb-3.5 flex items-center gap-2.5">
                  <span className="inline-block h-4 w-3.5 bg-[#2d005c]" aria-hidden="true" />
                  <span className="text-[14px] font-medium text-[#2d005c]">
                    {bestPost.category}
                  </span>
                </div>

                <Link to={bestPost.slug} className="group block">
                  <h3 className="mb-4 text-[26px] font-bold leading-[1.28] text-[#1d1d1f] transition-colors group-hover:text-[#6a00d1] sm:text-[30px]">
                    {bestPost.title}
                  </h3>
                </Link>

                <p className="mb-7 max-w-[460px] text-[14px] leading-[1.65] text-[#4a4a4f]">
                  {bestPost.excerpt}
                </p>

                <div className="text-[12px] text-[#7c7c82]">{bestPost.date}</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ---------- 5. Ստորին 3 Սյունակ Բլոգային Քարտեր ---------- */}
      <section className="mx-auto max-w-[1340px] px-6 pt-4 pb-20 lg:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {filteredBottom.map((post, idx) => (
            <article key={post.id || `${post.slug}-${idx}`} className="flex flex-col">
              <Link
                to={post.slug}
                className="group block overflow-hidden rounded-[4px] bg-[#f4f3f6]"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-[235px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>

              <div className="mt-4 flex items-center gap-2">
                <span className="inline-block h-3.5 w-[3px] bg-[#2d005c]" aria-hidden="true" />
                <span className="text-[13px] font-medium text-[#2d005c]">{post.category}</span>
              </div>

              <Link to={post.slug} className="group block">
                <h3 className="mt-2.5 text-[18px] font-bold leading-[1.35] text-[#1d1d1f] transition-colors group-hover:text-[#6a00d1]">
                  {post.title}
                </h3>
              </Link>

              <div className="mt-auto pt-4 text-[12px] text-[#b2b2b8]">{post.date}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}