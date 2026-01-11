"use client";
import React, { useState } from "react";
import Head from "next/head";
import {
  Menu,
  X,
  Lightbulb,
  Layout,
  Rocket,
  Globe,
  Zap,
  Eye,
  Sparkles,
  Mail,
  Share2,
} from "lucide-react";

const SkryptAboutPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Data for the Timeline Section
  const timelineData = [
    {
      year: "2018",
      title: "Incubation",
      description:
        "Concept born in a small garage in Berlin. Focused on decentralized computing and modular UI frameworks.",
      icon: <Lightbulb size={20} className="text-cyan-900" />,
      bg: "bg-cyan-400",
    },
    {
      year: "2019",
      title: "Development Phase",
      description:
        "Core engine alpha released. First round of seed funding secured to expand the engineering team to 15 specialists.",
      icon: <Layout size={20} className="text-cyan-400" />,
      bg: "bg-[#161b22] border border-cyan-500/30",
    },
    {
      year: "2021",
      title: "Official Launch",
      description:
        "Market entry with enterprise solutions for Fortune 500 tech firms. Scaled operations to North America.",
      icon: <Rocket size={20} className="text-cyan-400" />,
      bg: "bg-[#161b22] border border-cyan-500/30",
    },
    {
      year: "PRESENT",
      title: "Global Scale",
      description:
        "Powering over 200 high-scale applications worldwide with a distributed team across 12 countries.",
      icon: <Globe size={20} className="text-cyan-400" />,
      bg: "bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]",
    },
  ];

  // Data for the Team Section
  const teamData = [
    {
      name: "Erik Vancer",
      role: "Founder & CEO",
      img: "https://i.pravatar.cc/150?u=erik",
    },
    {
      name: "Lina Chen",
      role: "Head of Engineering",
      img: "https://i.pravatar.cc/150?u=lina",
    },
    {
      name: "Marcus Thorne",
      role: "Design Director",
      img: "https://i.pravatar.cc/150?u=marcus",
    },
    {
      name: "Sarah Jenkins",
      role: "Lead Architect",
      img: "https://i.pravatar.cc/150?u=sarah",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0d1219] text-white font-sans selection:bg-cyan-500/30">
      <Head>
        <title>Skrypt - Our Vision</title>
      </Head>


      {/* Main Content - Added padding-top to account for fixed header */}
      <main className="pt-40 pb-20">
        {/* Hero / Vision Section */}
        <section className="text-center px-6 mb-32 max-w-4xl mx-auto">
          <p className="text-cyan-400 font-bold tracking-[0.2em] text-xs uppercase mb-6">
            Our Vision
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
            Engineering the future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              digital architecture.
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We are a team of architects, engineers, and visionaries dedicated to
            building high-performance software that powers the next generation
            of global industry.
          </p>
        </section>

        {/* Journey Timeline Section */}
        <section className="max-w-3xl mx-auto px-6 mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">Our Journey</h2>
          </div>

          <div className="relative pl-4 md:pl-0">
            {/* Vertical Connecting Line */}
            <div className="absolute left-8 md:left-[35px] top-4 bottom-12 w-0.5 bg-gradient-to-b from-cyan-500/40 via-cyan-500/20 to-transparent"></div>

            <div className="space-y-12">
              {timelineData.map((item, index) => (
                <div key={index} className="flex gap-8 relative group">
                  {/* Icon Node */}
                  <div className="relative z-10 shrink-0">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                        index === 0 || index === 3
                          ? "bg-cyan-900/20 border border-cyan-500 text-cyan-400"
                          : "bg-[#161b22] border border-white/10 text-slate-400 group-hover:border-cyan-500/50 group-hover:text-cyan-400"
                      }`}
                    >
                      {item.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pt-2">
                    <span className="text-cyan-400 font-bold text-sm tracking-wider block mb-1">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="max-w-7xl mx-auto px-6 mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Core Values</h2>
            <p className="text-slate-400">
              The principles that guide our development process.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Value 1: Efficiency */}
            <div className="bg-[#121820] border border-white/5 rounded-2xl p-8 hover:border-cyan-500/30 transition-all group">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Zap size={24} />
              </div>
              <h3 className="text-lg font-bold mb-3">Efficiency</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We optimize for performance at every layer of the stack,
                ensuring lightning-fast delivery and execution.
              </p>
            </div>

            {/* Value 2: Transparency */}
            <div className="bg-[#121820] border border-white/5 rounded-2xl p-8 hover:border-cyan-500/30 transition-all group">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Eye size={24} />
              </div>
              <h3 className="text-lg font-bold mb-3">Transparency</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Open communication and clear roadmaps. We believe in building
                trust through radical honesty.
              </p>
            </div>

            {/* Value 3: Innovation */}
            <div className="bg-[#121820] border border-white/5 rounded-2xl p-8 hover:border-cyan-500/30 transition-all group">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <Sparkles size={24} />
              </div>
              <h3 className="text-lg font-bold mb-3">Innovation</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Constantly pushing the boundaries of what's possible with
                emerging technologies and new paradigms.
              </p>
            </div>
          </div>
        </section>

        {/* The Collective Section */}
        <section className="max-w-6xl mx-auto px-6 mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">The Collective</h2>
            <p className="text-slate-400">
              Meet the architects of your digital success.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
            {teamData.map((member, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative mb-6">
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-cyan-400 rounded-full blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover border-2 border-white/10 relative z-10 grayscale group-hover:grayscale-0 group-hover:border-cyan-400/50 transition-all duration-500"
                  />
                </div>
                <h3 className="text-lg font-bold text-white">{member.name}</h3>
                <p className="text-cyan-400 text-xs font-bold uppercase tracking-wide mt-1">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="max-w-5xl mx-auto px-6">
          <div className="bg-[#121820] rounded-3xl p-12 md:p-16 text-center border border-white/5 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-cyan-900/10 to-transparent pointer-events-none"></div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">
              Ready to build the future?
            </h2>
            <p className="text-slate-400 mb-10 max-w-lg mx-auto relative z-10 text-sm md:text-base">
              Join the ranks of leading innovators who trust Skrypt to build
              their core digital infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <button className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 px-8 py-3 rounded-full font-bold transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)]">
                Start Project
              </button>
              <button className="bg-transparent border border-white/10 hover:bg-white/5 text-white px-8 py-3 rounded-full font-bold transition-all">
                Contact Us
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#05080c] py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-cyan-500 rounded-sm transform rotate-45"></div>
            <span className="text-slate-400 text-sm">Skrypt © 2024</span>
          </div>

          <div className="flex gap-8 text-xs text-slate-500 font-medium">
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Career
            </a>
          </div>

          <div className="flex gap-3">
            <button className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all bg-[#0B0F15]">
              <Mail size={14} />
            </button>
            <button className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400 transition-all bg-[#0B0F15]">
              <Share2 size={14} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SkryptAboutPage;
