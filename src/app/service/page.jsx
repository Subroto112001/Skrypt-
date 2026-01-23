"use client";

import React, { useState } from "react";
import {
  Rocket,
  Zap,
  ShieldCheck,
  Search,
  PenTool,
  Code2,
  RefreshCw,
  MoveRight,
  Terminal,
} from "lucide-react";

const SkryptServicePage = () => {
  const [activeTab, setActiveTab] = useState("Web Dev");

  // Methodology Steps Data
  const methodologySteps = [
    {
      id: 1,
      title: "Discovery",
      subtitle: "REQUIREMENTS & PLANNING",
      icon: <Search size={24} />,
      active: true,
    },
    {
      id: 2,
      title: "Design",
      subtitle: "UI/UX & PROTOTYPING",
      icon: <PenTool size={24} />,
      active: false,
    },
    {
      id: 3,
      title: "Develop",
      subtitle: "AGILE IMPLEMENTATION",
      icon: <Code2 size={24} />,
      active: false,
    },
    {
      id: 4,
      title: "QA",
      subtitle: "RIGOROUS TESTING",
      icon: <ShieldCheck size={24} />,
      active: false,
    },
    {
      id: 5,
      title: "Deploy",
      subtitle: "LAUNCH & MAINTENANCE",
      icon: <RefreshCw size={24} />,
      active: false,
    },
  ];

  // Project Data
  const projects = [
    {
      title: "Neo-Bank UI",
      tags: ["WEB DEV", "UI/UX"],
      description:
        "Next-generation fintech dashboard with real-time analytics and biometric security protocols.",
      image: "bg-gradient-to-br from-slate-200 to-slate-400",
    },
    {
      title: "Cyber-Shield",
      tags: ["CONSULTING", "SECURITY"],
      description:
        "Enterprise-level threat detection system utilizing AI-driven heuristic analysis.",
      image: "bg-gradient-to-br from-[#7cd147]/30 to-[#0B0F15]",
    },
    {
      title: "Ether-Node",
      tags: ["APP DEV", "WEB3"],
      description:
        "Decentralized asset management platform with automated smart contract orchestration.",
      image: "bg-gradient-to-br from-[#7cd147]/20 to-emerald-900/30",
    },
  ];

  return (
    <div className="relative pt-32 pb-20 overflow-hidden font-['Space_Grotesk']">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#7cd147]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0B0F15] to-transparent" />
      </div>

      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="text-center px-6 mb-32 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#7cd147]/30 bg-[#7cd147]/10 w-fit mx-auto mb-8">
            <Terminal size={14} className="text-[#7cd147]" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#7cd147] uppercase">
              Enterprise Grade Solutions
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight text-white">
            Architecting <span className="text-[#7cd147]">Digital</span>
            <br />
            <span className="text-[#7cd147]">Frontiers</span>
          </h1>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed mb-12">
            High-performance software solutions for the next generation of
            digital excellence. We build systems that scale with your vision.
          </p>

          <div className="inline-flex bg-[#0d1117] border border-slate-800 rounded-full p-1.5 mb-16">
            {["Web Dev", "App Dev", "Consulting"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-[#7cd147] text-[#0B0F15] shadow-[0_0_15px_rgba(124,209,71,0.4)]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="max-w-7xl mx-auto px-6 mb-40">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold mb-4 text-white">
                Featured Projects
              </h2>
              <p className="text-slate-400 leading-relaxed">
                A showcase of our high-fidelity engineering and design
                excellence across diverse industries.
              </p>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-[#0d1117] border border-slate-800 rounded-2xl overflow-hidden group hover:border-[#7cd147]/30 transition-all duration-300"
              >
                {/* Image Area */}
                <div
                  className={`h-48 w-full ${project.image} relative overflow-hidden`}
                >
                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
                </div>

                {/* Content Area */}
                <div className="p-6">
                  <div className="flex gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-bold bg-[#7cd147]/10 text-[#7cd147] px-2 py-1 rounded border border-[#7cd147]/20 uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-[#7cd147] text-sm font-bold hover:gap-3 transition-all"
                  >
                    View Case Study <MoveRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Feature Grid (Scalability, Performance, Security) */}
        <section className="max-w-7xl mx-auto px-6 mb-40">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-8 hover:border-[#7cd147]/30 transition-all group hover:-translate-y-1 duration-300">
              <div className="w-10 h-10 mb-6 text-[#7cd147] group-hover:scale-110 transition-transform">
                <Rocket size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Scalability</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Infrastructure built to handle millions of requests without
                breaking a sweat.
              </p>
            </div>

            <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-8 hover:border-[#7cd147]/30 transition-all group hover:-translate-y-1 duration-300">
              <div className="w-10 h-10 mb-6 text-[#7cd147] group-hover:scale-110 transition-transform">
                <Zap size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Performance</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Sub-second load times and optimized runtime performance across
                all devices.
              </p>
            </div>

            <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-8 hover:border-[#7cd147]/30 transition-all group hover:-translate-y-1 duration-300">
              <div className="w-10 h-10 mb-6 text-[#7cd147] group-hover:scale-110 transition-transform">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Security</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Enterprise-grade protection with end-to-end encryption and
                audits.
              </p>
            </div>
          </div>
        </section>

        {/* Methodology Section */}
        <section className="max-w-7xl mx-auto px-6 mb-40">
          <div className="text-center mb-20">
            <h2 className="text-3xl font-bold mb-4 text-white">
              The Skrypt Methodology
            </h2>
            <div className="w-24 h-1 bg-[#7cd147] rounded-full mx-auto shadow-[0_0_10px_rgba(124,209,71,0.5)]"></div>
          </div>

          {/* Horizontal Timeline */}
          <div className="relative hidden md:block">
            <div className="absolute top-[30px] left-0 w-full border-t-2 border-dashed border-slate-800 z-0"></div>
            <div className="grid grid-cols-5 gap-4 relative z-10">
              {methodologySteps.map((step) => (
                <div
                  key={step.id}
                  className="flex flex-col items-center text-center group cursor-pointer"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 bg-[#0d1117] border-2 ${
                      step.active
                        ? "border-[#7cd147] text-[#7cd147] shadow-[0_0_20px_rgba(124,209,71,0.2)]"
                        : "border-slate-700 text-slate-500 group-hover:border-[#7cd147]/50 group-hover:text-[#7cd147]"
                    }`}
                  >
                    {step.icon}
                  </div>
                  <h4
                    className={`font-bold mb-1 ${
                      step.active ? "text-white" : "text-slate-300"
                    }`}
                  >
                    {step.title}
                  </h4>
                  <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase">
                    {step.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Vertical Timeline */}
          <div className="md:hidden space-y-8 relative pl-6 border-l border-dashed border-slate-800 ml-4">
            {methodologySteps.map((step) => (
              <div key={step.id} className="relative pl-6">
                <div
                  className={`absolute -left-[35px] w-12 h-12 rounded-xl flex items-center justify-center bg-[#0d1117] border-2 ${
                    step.active
                      ? "border-[#7cd147] text-[#7cd147]"
                      : "border-slate-700 text-slate-500"
                  }`}
                >
                  {React.cloneElement(step.icon, { size: 20 })}
                </div>
                <h4 className="font-bold text-lg text-white">{step.title}</h4>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                  {step.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-5xl mx-auto px-6">
          <div className="bg-[#0d1117] rounded-3xl p-12 md:p-20 text-center border border-slate-800 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#7cd147]/10 rounded-full blur-[100px] pointer-events-none"></div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10 text-white">
              Ready to Skrypt your vision?
            </h2>
            <p className="text-slate-400 mb-10 max-w-lg mx-auto relative z-10 text-lg">
              Join the elite group of companies building the future with our
              specialized engineering teams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <button className="bg-[#7cd147] hover:opacity-90 text-[#0B0F15] px-10 py-4 rounded font-bold transition-all shadow-[0_0_20px_rgba(124,209,71,0.3)]">
                Start a Project
              </button>
              <button className="bg-transparent border-2 border-slate-700 hover:bg-slate-800 text-white px-10 py-4 rounded font-bold transition-all">
                Schedule a Call
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SkryptServicePage;
