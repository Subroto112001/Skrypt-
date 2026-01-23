"use client";

import React from "react";

const Header = () => {
  const navItems = [{
    id: 1,
    name: "Services",
    url:"/service"
  }, {
    id: 2, name: "Products",
    url:"/products"
  }, {
    id: 3, name: "Agency",
    url:"/agency"
  }, {
    id: 4, name: "About",
    url:"/about-us"
  }]; 
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F15]/70 backdrop-blur-xl border-b border-[#7cd147]/10 font-['Space_Grotesk']">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="size-6 text-[#7cd147]">
            <svg
              fill="none"
              viewBox="0 0 48 48"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                clipRule="evenodd"
                d="M24 18.4228L42 11.475V34.3663C42 34.7796 41.7457 35.1504 41.3601 35.2992L24 42V18.4228Z"
                fill="currentColor"
                fillRule="evenodd"
              />
              <path
                clipRule="evenodd"
                d="M24 8.18819L33.4123 11.574L24 15.2071L14.5877 11.574L24 8.18819ZM9 15.8487L21 20.4805V37.6263L9 32.9945V15.8487ZM27 37.6263V20.4805L39 15.8487V32.9945L27 37.6263ZM25.354 2.29885C24.4788 1.98402 23.5212 1.98402 22.646 2.29885L4.98454 8.65208C3.7939 9.08038 3 10.2097 3 11.475V34.3663C3 36.0196 4.01719 37.5026 5.55962 38.098L22.9197 44.7987C23.6149 45.0671 24.3851 45.0671 25.0803 44.7987L42.4404 38.098C43.9828 37.5026 45 36.0196 45 34.3663V11.475C45 10.2097 44.2061 9.08038 43.0155 8.65208L25.354 2.29885Z"
                fill="currentColor"
                fillRule="evenodd"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Skrypt<span className="text-[#7cd147]">.</span>
          </h2>
        </div>

        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.url}
              className="text-sm font-medium text-slate-300 hover:text-[#7cd147] transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <button className="bg-[#7cd147] text-[#0B0F15] px-6 py-2 rounded font-bold text-sm tracking-wide hover:opacity-90 transition-opacity">
          GET STARTED
        </button>
      </div>
    </header>
  );
};

export default Header;
