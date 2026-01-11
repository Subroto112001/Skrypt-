import {

  Github,
  Twitter,
  Linkedin,

} from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#05080c] pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-6 bg-cyan-500 rounded transform rotate-45"></div>
            <span className="text-xl font-bold">Skrypt</span>
          </div>
          <p className="text-slate-500 text-sm max-w-xs">
            © 2024 Skrypt Labs. <br /> All rights reserved.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-sm tracking-wider">PLATFORM</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Process
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Pricing
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-sm tracking-wider">CONNECT</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li>
              <a
                href="#"
                className="hover:text-cyan-400 transition-colors flex items-center gap-2"
              >
                <Twitter size={16} /> X/Twitter
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-cyan-400 transition-colors flex items-center gap-2"
              >
                <Github size={16} /> GitHub
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-cyan-400 transition-colors flex items-center gap-2"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
