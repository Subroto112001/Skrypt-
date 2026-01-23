"use client";
import React from "react";
import {
  Lightbulb,
  Layout,
  Rocket,
  Globe,
  Zap,
  Eye,
  Sparkles,
} from "lucide-react";

const SkryptAboutPage = () => {
  // Data for the Timeline Section
  const timelineData = [
    {
      year: "2018",
      title: "Incubation",
      description:
        "Concept born in a small garage in Berlin. Focused on decentralized computing and modular UI frameworks.",
      icon: <Lightbulb size={20} className="text-[#0B0F15]" />,
      highlight: true,
    },
    {
      year: "2019",
      title: "Development Phase",
      description:
        "Core engine alpha released. First round of seed funding secured to expand the engineering team to 15 specialists.",
      icon: <Layout size={20} className="text-[#7cd147]" />,
      highlight: false,
    },
    {
      year: "2021",
      title: "Official Launch",
      description:
        "Market entry with enterprise solutions for Fortune 500 tech firms. Scaled operations to North America.",
      icon: <Rocket size={20} className="text-[#7cd147]" />,
      highlight: false,
    },
    {
      year: "PRESENT",
      title: "Global Scale",
      description:
        "Powering over 200 high-scale applications worldwide with a distributed team across 12 countries.",
      icon: <Globe size={20} className="text-[#0B0F15]" />,
      highlight: true,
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
    <div className="relative pt-32 pb-20 overflow-hidden font-['Space_Grotesk']">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#7cd147]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0B0F15] to-transparent" />
      </div>

      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero / Vision Section */}
        <section className="text-center px-6 mb-32 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#7cd147]/30 bg-[#7cd147]/10 w-fit mx-auto mb-6">
            <Sparkles size={14} className="text-[#7cd147]" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-[#7cd147] uppercase">
              Our Vision
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-white">
            Engineering the future of <br />
            <span className="text-[#7cd147]">digital architecture.</span>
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
            <h2 className="text-3xl font-bold text-white">Our Journey</h2>
          </div>

          <div className="relative pl-4 md:pl-0">
            {/* Vertical Connecting Line */}
            <div className="absolute left-8 md:left-[35px] top-4 bottom-12 w-0.5 bg-gradient-to-b from-[#7cd147]/40 via-[#7cd147]/20 to-transparent"></div>

            <div className="space-y-12">
              {timelineData.map((item, index) => (
                <div key={index} className="flex gap-8 relative group">
                  {/* Icon Node */}
                  <div className="relative z-10 shrink-0">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                        item.highlight
                          ? "bg-[#7cd147] text-[#0B0F15] shadow-[0_0_20px_rgba(124,209,71,0.4)]"
                          : "bg-[#0B0F15] border border-slate-700 text-slate-400 group-hover:border-[#7cd147]/50 group-hover:text-[#7cd147]"
                      }`}
                    >
                      {item.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pt-2">
                    <span className="text-[#7cd147] font-bold text-sm tracking-wider block mb-1">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold mb-2 text-white">
                      {item.title}
                    </h3>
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
            <h2 className="text-3xl font-bold mb-4 text-white">Core Values</h2>
            <p className="text-slate-400">
              The principles that guide our development process.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Value 1: Efficiency */}
            <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-8 hover:border-[#7cd147]/30 transition-all group">
              <div className="w-12 h-12 bg-[#7cd147]/10 rounded-lg flex items-center justify-center text-[#7cd147] mb-6 group-hover:scale-110 transition-transform">
                <Zap size={24} />
              </div>
              <h3 className="text-lg font-bold mb-3 text-white">Efficiency</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We optimize for performance at every layer of the stack,
                ensuring lightning-fast delivery and execution.
              </p>
            </div>

            {/* Value 2: Transparency */}
            <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-8 hover:border-[#7cd147]/30 transition-all group">
              <div className="w-12 h-12 bg-[#7cd147]/10 rounded-lg flex items-center justify-center text-[#7cd147] mb-6 group-hover:scale-110 transition-transform">
                <Eye size={24} />
              </div>
              <h3 className="text-lg font-bold mb-3 text-white">
                Transparency
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Open communication and clear roadmaps. We believe in building
                trust through radical honesty.
              </p>
            </div>

            {/* Value 3: Innovation */}
            <div className="bg-[#0d1117] border border-slate-800 rounded-2xl p-8 hover:border-[#7cd147]/30 transition-all group">
              <div className="w-12 h-12 bg-[#7cd147]/10 rounded-lg flex items-center justify-center text-[#7cd147] mb-6 group-hover:scale-110 transition-transform">
                <Sparkles size={24} />
              </div>
              <h3 className="text-lg font-bold mb-3 text-white">Innovation</h3>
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
            <h2 className="text-3xl font-bold mb-4 text-white">
              The Collective
            </h2>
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
                  <div className="absolute inset-0 bg-[#7cd147] rounded-full blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover border-2 border-slate-700 relative z-10 grayscale group-hover:grayscale-0 group-hover:border-[#7cd147]/50 transition-all duration-500"
                  />
                </div>
                <h3 className="text-lg font-bold text-white">{member.name}</h3>
                <p className="text-[#7cd147] text-xs font-bold uppercase tracking-wide mt-1">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="max-w-5xl mx-auto px-6">
          <div className="bg-[#0d1117] rounded-3xl p-12 md:p-16 text-center border border-slate-800 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#7cd147]/5 to-transparent pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#7cd147]/10 rounded-full blur-[100px] pointer-events-none"></div>

            <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10 text-white">
              Ready to build the future?
            </h2>
            <p className="text-slate-400 mb-10 max-w-lg mx-auto relative z-10 text-sm md:text-base">
              Join the ranks of leading innovators who trust Skrypt to build
              their core digital infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <button className="bg-[#7cd147] hover:opacity-90 text-[#0B0F15] px-8 py-3 rounded font-bold transition-all shadow-[0_0_20px_rgba(124,209,71,0.3)]">
                Start Project
              </button>
              <button className="bg-transparent border-2 border-slate-700 hover:bg-slate-800 text-white px-8 py-3 rounded font-bold transition-all">
                Contact Us
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SkryptAboutPage;
