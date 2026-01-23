"use client";

import React from "react";
import { Share2, Mail, Code } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-900 py-10 relative z-10 bg-[#0B0F15] font-['Space_Grotesk']">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Skrypt Agency. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a
            href="#"
            className="text-slate-400 hover:text-[#7cd147] transition-colors"
          >
            <Share2 size={20} />
          </a>
          <a
            href="#"
            className="text-slate-400 hover:text-[#7cd147] transition-colors"
          >
            <Mail size={20} />
          </a>
          <a
            href="#"
            className="text-slate-400 hover:text-[#7cd147] transition-colors"
          >
            <Code size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
