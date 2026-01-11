"use client";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="bg-[#0B0F15] text-white font-sans selection:bg-cyan-500/30">
      {/* FLOATING PILL HEADER */}
      <div className="flex justify-center py-8 px-4">
        <nav className="bg-[#121820]/90 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 w-[90%]  shadow-2xl flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-md transform rotate-45 flex-shrink-0"></div>
            <span className="text-lg font-bold tracking-tight ml-1">
              Skrypt
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="/" className="hover:text-cyan-400 transition-colors">
              Home
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Solutions
            </a>
            <a
              href="/about-us"
              className="hover:text-cyan-400 transition-colors"
            >
              About Us
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Showcase
            </a>

            <a
              href="/service"
              className="hover:text-cyan-400 transition-colors"
            >
              Service
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <button className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 px-6 py-2 rounded-full text-sm font-bold transition-all shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]">
              Let's Talk
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-slate-300 p-1"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile Dropdown (Positioned relative to the floating header) */}
        {isMenuOpen && (
          <div className="absolute top-full mt-2 w-[90%] max-w-5xl bg-[#121820] border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
            <a href="#" className="text-slate-300 hover:text-cyan-400 text-lg">
              Solutions
            </a>
            <a href="#" className="text-slate-300 hover:text-cyan-400 text-lg">
              Showcase
            </a>
            <a href="#" className="text-slate-300 hover:text-cyan-400 text-lg">
              Stack
            </a>
            <a href="#" className="text-slate-300 hover:text-cyan-400 text-lg">
              Journal
            </a>
            <button className="w-full bg-cyan-400 text-slate-900 py-3 rounded-xl font-bold mt-2">
              Let's Talk
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
