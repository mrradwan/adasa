import React from "react";
import { LuNewspaper } from "react-icons/lu";
import { IoIosSearch, IoMdTime } from "react-icons/io";
import { CiGrid41 } from "react-icons/ci";
import { FaBars, FaChevronLeft } from "react-icons/fa";
import { CiCalendarDate } from "react-icons/ci";
import { FaArrowLeftLong } from "react-icons/fa6";
import { TfiFaceSad } from "react-icons/tfi";
import { RiLoopRightLine } from "react-icons/ri";
import { HiMiniXMark } from "react-icons/hi2";
import { NavLink } from "react-router-dom";

import { useBlogLogic } from "./useBlogLogic";

export default function Blog() {
  const {
    activeCategory,
    viewMode,
    setViewMode,
    searchQuery,
    handleSearch,
    currentPosts,
    filteredPosts,
    currentPage,
    totalPages,
    paginate,
    handleCategoryChange,
    resetFilters,
    getButtonStyles,
    setCurrentPage,
  } = useBlogLogic();
  return (
    <>
      <div className="min-h-screen bg-[#0a0a0a]">
        <div className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-[#0a0a0a]"></div>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-size-[60px_60px]"></div>
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-11">
            <span className="section-label inline-flex items-center gap-2 mb-6 before:content-[''] before:w-1.5 before:h-1.5 before:bg-orange-500 before:rounded-full before:animate-pulse">
              <LuNewspaper className="w-4 h-4" />
              مدونتنا
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              استكشف <span className="gradient-text">مقالاتنا</span>
            </h1>
            <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
              اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
            </p>
          </div>
        </div>
        <div className="sticky top-20 z-40 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-[#262626]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  placeholder="ابحث في المقالات..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="w-full bg-[#161616] text-white border border-[#262626] rounded-xl px-5 py-3 pr-12 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 placeholder-neutral-500 transition-all"
                />
                <IoIosSearch className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  "الكل",
                  "إضاءة",
                  "بورتريه",
                  "مناظر طبيعية",
                  "تقنيات",
                  "معدات",
                ].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={getButtonStyles(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-36.5">
          <div className="mb-8 flex items-center justify-between">
            <p className="text-neutral-400">
              عرض{" "}
              <span className="font-bold text-white">
                {filteredPosts.length}{" "}
              </span>
              مقالات
            </p>
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-[#161616] border border-[#262626] rounded-xl p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all duration-300 cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-orange-500 text-white"
                      : "text-neutral-400 hover:text-white"
                  }`}
                  title="عرض شبكي"
                >
                  <CiGrid41 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-all duration-300 cursor-pointer ${
                    viewMode === "list"
                      ? "bg-orange-500 text-white"
                      : "text-neutral-400 hover:text-white"
                  }`}
                  title="عرض قائمة"
                >
                  <FaBars className="w-5 h-5" />
                </button>
              </div>

              {(activeCategory !== "الكل" || searchQuery !== "") && (
                <button
                  onClick={resetFilters}
                  className="text-sm text-neutral-500 hover:text-orange-500 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <HiMiniXMark className="w-4 h-4" />
                  مسح الفلاتر
                </button>
              )}
            </div>
          </div>

          {filteredPosts.length > 0 ? (
            viewMode === "grid" ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentPosts.map((post) => (
                  <article key={post.id} className="group card overflow-hidden">
                    <NavLink className="block" to={`/blog/${post.id}`}>
                      <div className="relative h-52 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute top-4 right-4">
                          <span className="px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]">
                            {post.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
                          <span className="flex items-center gap-1">
                            <IoMdTime className="w-4 h-4" />
                            {post.readTime}
                          </span>
                          <span className="w-1 h-1 bg-neutral-600 rounded-full"></span>
                          <span>{post.date}</span>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight">
                          {post.title}
                        </h3>
                        <p className="text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
                          <div className="flex items-center gap-3">
                            <img
                              src={post.author.avatar}
                              alt={post.author.name}
                              className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]"
                            />
                            <div>
                              <p className="text-sm font-medium text-white">
                                {post.author.name}
                              </p>
                              <p className="text-xs text-neutral-500">
                                {post.author.role}
                              </p>
                            </div>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                            <FaChevronLeft className="w-4 h-4 text-orange-500 group-hover:text-white transition-colors duration-300" />
                          </div>
                        </div>
                      </div>
                    </NavLink>
                  </article>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {currentPosts.map((post) => (
                  <article
                    key={post.id}
                    className="group bg-[#161616] rounded-2xl border border-[#262626] hover:border-orange-500/30 transition-all duration-500 overflow-hidden"
                  >
                    <NavLink
                      className="flex flex-col md:flex-row"
                      to={`/blog/${post.id}`}
                    >
                      <div className="relative w-full md:w-72 lg:w-80 h-52 md:h-auto shrink-0 overflow-hidden">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-linear-to-l from-[#161616]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      <div className="flex-1 p-6 flex flex-col justify-center">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <span className="px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-semibold rounded-full border border-orange-500/20">
                            {post.category}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-neutral-500">
                            <IoMdTime className="w-4 h-4" />
                            {post.readTime}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-neutral-500">
                            <CiCalendarDate className="w-4 h-4" />
                            {post.date}
                          </span>
                        </div>
                        <h2 className="text-xl lg:text-2xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2">
                          {post.title}
                        </h2>
                        <p className="text-neutral-400 mb-4 line-clamp-2 leading-relaxed">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between mt-auto">
                          <div className="flex items-center gap-3">
                            <img
                              src={post.author.avatar}
                              alt={post.author.name}
                              className="w-10 h-10 rounded-full object-cover ring-2 ring-[#262626]"
                            />
                            <div>
                              <p className="text-sm font-semibold text-white">
                                {post.author.name}
                              </p>
                              <p className="text-xs text-neutral-500">
                                {post.author.role}
                              </p>
                            </div>
                          </div>
                          <span className="hidden sm:inline-flex items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                            اقرأ المقال
                            <FaArrowLeftLong className="w-5 h-5" />
                          </span>
                        </div>
                      </div>
                    </NavLink>
                  </article>
                ))}
              </div>
            )
          ) : (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-[#161616] border border-[#262626] rounded-full flex items-center justify-center mx-auto mb-6">
                <TfiFaceSad className="w-12 h-12 text-neutral-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                لا توجد مقالات
              </h3>
              <p className="text-neutral-400 mb-6">
                حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.
              </p>

              <button
                onClick={resetFilters}
                className="btn-primary inline-flex items-center gap-2"
              >
                <RiLoopRightLine className="w-5 h-5" />
                إعادة تعيين الفلاتر
              </button>
            </div>
          )}
          {totalPages > 1 && (
            <>
              <div className="flex justify-center items-center gap-2 mt-12">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="p-3 rounded-xl border transition-all duration-300 bg-[#161616] border-[#262626] text-white hover:border-orange-500/50 hover:bg-[#1a1a1a] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <FaChevronLeft className="w-5 h-5 rotate-180" />
                </button>

                <div className="flex items-center gap-1">
                  {[...Array(totalPages)].map((_, index) => {
                    const pageNum = index + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => paginate(pageNum)}
                        className={`min-w-11 h-11 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer
                        ${
                          currentPage === pageNum
                            ? "bg-linear-to-r from-orange-500 to-orange-600 text-white"
                            : "bg-[#161616] text-neutral-400 border border-[#262626] hover:text-white hover:border-orange-500/50"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="p-3 cursor-pointer rounded-xl border transition-all duration-300 bg-[#161616] border-[#262626] text-white hover:border-orange-500/50 hover:bg-[#1a1a1a] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaChevronLeft className="w-5 h-5" />
                </button>
              </div>
              <p className="text-center text-neutral-500 mt-4 text-sm">
                صفحة {currentPage} من {totalPages}
              </p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
