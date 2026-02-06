import React, { useState } from "react";
import logo from "../../img/logo.png";
import { IoSearchSharp } from "react-icons/io5";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkStyles = ({ isActive }) => {
    return `px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300
    ${
      isActive
        ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
        : "text-neutral-400 hover:text-white"
    }`;
  };

  const mobileLinkStyles = ({ isActive }) => {
    return `px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 block
    ${
      isActive
        ? "bg-orange-500/10 text-orange-500 border border-orange-500/30"
        : "text-neutral-400 hover:bg-[#1a1a1a] hover:text-white"
    }`;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-[#161616] backdrop-blur-xl border-b border-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden group-hover:scale-105 transition-all duration-300">
              <img
                className="w-full h-full object-cover"
                src={logo}
                alt="Logo"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-linear-to-r from-white to-neutral-300 bg-clip-text text-transparent">
                عدسة
              </span>
              <span className="text-xs text-orange-400/80 hidden sm:block tracking-wide">
                عالم التصوير الفوتوغرافي
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center">
            <div className="flex items-center bg-[#161616] rounded-full p-1.5 border border-[#262626]">
              <NavLink to="/" className={navLinkStyles}>
                الرئيسية
              </NavLink>
              <NavLink to="/blog" className={navLinkStyles}>
                المدونة
              </NavLink>
              <NavLink to="/about" className={navLinkStyles}>
                من نحن
              </NavLink>
            </div>
          </div>

          {/* Icons & Button */}
          <div className="hidden md:flex items-center gap-3">
            <button className="p-3 text-neutral-500 hover:text-orange-500 hover:bg-[#161616] rounded-xl transition-all duration-300 cursor-pointer">
              <IoSearchSharp className="text-2xl" />
            </button>
            <Link to="/blog" className="btn-primary text-sm">
              ابدأ القراءة
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-3 text-neutral-400 hover:text-white cursor-pointer"
          >
            {isOpen ? (
              <FaTimes className="text-xl" />
            ) : (
              <FaBars className="text-xl" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100 visible" : "max-h-0 opacity-0 invisible"}`}
      >
        <div className="bg-[#161616]/95 backdrop-blur-xl border-t border-[#262626] shadow-2xl">
          <div className="px-4 py-6 space-y-3 flex flex-col">
            <NavLink
              to="/"
              className={mobileLinkStyles}
              onClick={() => setIsOpen(false)}
            >
              الرئيسية
            </NavLink>
            <NavLink
              to="/blog"
              className={mobileLinkStyles}
              onClick={() => setIsOpen(false)}
            >
              المدونة
            </NavLink>
            <NavLink
              to="/about"
              className={mobileLinkStyles}
              onClick={() => setIsOpen(false)}
            >
              من نحن
            </NavLink>

            <Link
              to="/blog"
              className="btn-primary text-sm text-center mt-4 w-full block py-3"
              onClick={() => setIsOpen(false)}
            >
              ابدأ القراءة
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
