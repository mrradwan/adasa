import React from "react";
import { NavLink } from "react-router-dom";
import { BsTwitterX } from "react-icons/bs";
import { FaLinkedin, FaGithub, FaYoutube, FaChevronRight, FaHeart } from "react-icons/fa6";

export default function Footer() {
  return (
    <>
      <footer className="relative bg-[#0a0a0a] text-neutral-300 overflow-hidden border-t border-[#262626]">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            <div className="lg:col-span-1">
              <NavLink to="/" className="flex items-center gap-3 mb-6 group">
                <div className="w-11 h-11 bg-linear-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center group-hover:scale-105 transition-all duration-300 shadow-xl shadow-orange-500/30">
                  <span className="text-white font-bold text-xl">ع</span>
                </div>
                <span className="text-xl font-bold text-white">عدسة</span>
              </NavLink>
              <p className="text-sm text-neutral-500 mb-6 leading-relaxed">
                مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار
                المحترفين ونصائح عملية لتطوير مهاراتكم.
              </p>
              
              <div className="flex gap-2">
                <a className="footer-link" target="_blank" rel="noopener noreferrer" href="https://x.com/adasah">
                  <BsTwitterX />
                </a>
                <a className="footer-link" target="_blank" rel="noopener noreferrer" href="https://github.com/adasah">
                  <FaGithub />
                </a>
                <a className="footer-link" target="_blank" rel="noopener noreferrer" href="https://linkedin.com/company/adasah">
                  <FaLinkedin />
                </a>
                <a className="footer-link" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@adasah">
                  <FaYoutube />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-linear-to-r from-orange-500 to-yellow-500 rounded-full"></span>
                استكشف
              </h3>
              <ul className="space-y-4">
                <li>
                  <NavLink to="/" className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group">
                    <FaChevronRight className="w-3 h-3 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180" />
                    الرئيسية
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/blog" className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group">
                    <FaChevronRight className="w-3 h-3 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180" />
                    المدونة
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/about" className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group">
                    <FaChevronRight className="w-3 h-3 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180" />
                    من نحن
                  </NavLink>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-linear-to-r from-orange-500 to-yellow-500 rounded-full"></span>
                التصنيفات
              </h3>
              <ul className="space-y-4">
                <li>
                  <NavLink to="/category/lighting" className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group">
                    <FaChevronRight className="w-3 h-3 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180" />
                    إضاءة
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/category/portrait" className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group">
                    <FaChevronRight className="w-3 h-3 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180" />
                    بورتريه
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/category/landscape" className="text-sm text-neutral-500 hover:text-orange-500 transition-colors duration-300 flex items-center gap-2 group">
                    <FaChevronRight className="w-3 h-3 opacity-0 -mr-4 group-hover:opacity-100 group-hover:mr-0 transition-all duration-300 text-orange-500 rotate-180" />
                    مناظر طبيعية
                  </NavLink>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-linear-to-r from-orange-500 to-yellow-500 rounded-full"></span>
                ابقى على اطلاع
              </h3>
              <p className="text-sm text-neutral-500 mb-4">
                اشترك للحصول على أحدث المقالات والتحديثات.
              </p>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="أدخل بريدك الإلكتروني"
                    className="w-full px-4 py-3 bg-[#161616] border border-[#262626] rounded-xl text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all duration-300 placeholder-neutral-600"
                  />
                </div>
                <button type="submit" className="w-full btn-primary text-sm shadow-lg shadow-orange-500/20">
                  اشترك
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="relative border-t border-[#262626] bg-[#050505]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-neutral-600 inline-flex items-center gap-1">
                © 2026 عدسة. صنع بكل <FaHeart className="text-orange-500 animate-pulse" />{" "}
                جميع الحقوق محفوظة.
              </p>
              <div className="flex gap-6">
                <NavLink to="/privacy" className="text-sm text-neutral-600 hover:text-orange-500 transition-colors duration-300">
                  سياسة الخصوصية
                </NavLink>
                <NavLink to="/terms" className="text-sm text-neutral-600 hover:text-orange-500 transition-colors duration-300">
                  شروط الخدمة
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}