
import React from "react";
import {
  Zap,
  Layers,
  PenTool,
  Cloud,
  Menu,
  X,
  Github,
  Twitter,
  Linkedin,
  Code,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

const SkryptHomepage = () => {


  return (
    <div className="min-h-screen bg-[#0B0F15] text-white font-sans selection:bg-cyan-500/30">
  

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              Architecting <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Digital Excellence
              </span>
            </h1>
            <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
              Premium software development for the next generation of digital
              products. We turn complex requirements into elegant code.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 px-8 py-4 rounded-full font-semibold transition-all">
                Start a Project
              </button>
              <button className="border border-white/10 hover:bg-white/5 text-white px-8 py-4 rounded-full font-semibold transition-all">
                View Portfolio
              </button>
            </div>
          </div>

          {/* Code Window Visual */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-[#161b22] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
              <div className="bg-[#0d1117] px-4 py-3 border-b border-white/5 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <div className="ml-4 text-xs text-slate-500 font-mono">
                  architecture.skrypt
                </div>
              </div>
              <div className="p-6 overflow-x-auto">
                <pre className="font-mono text-sm leading-relaxed">
                  <code className="text-slate-300">
                    <span className="text-slate-500">01</span>{" "}
                    <span className="text-purple-400">class</span>{" "}
                    <span className="text-yellow-200">SkryptEngine</span>{" "}
                    <span className="text-slate-500">{`{`}</span>
                    {"\n"}
                    <span className="text-slate-500">02</span>{" "}
                    <span className="text-blue-400">constructor</span> (
                    <span className="text-orange-300">config</span>){" "}
                    <span className="text-slate-500">{`{`}</span>
                    {"\n"}
                    <span className="text-slate-500">03</span>{" "}
                    <span className="text-cyan-400">this</span>.quality ={" "}
                    <span className="text-green-400">'unmatched'</span>;{"\n"}
                    <span className="text-slate-500">04</span>{" "}
                    <span className="text-cyan-400">this</span>.speed ={" "}
                    <span className="text-green-400">'rapid'</span>;{"\n"}
                    <span className="text-slate-500">05</span>{" "}
                    <span className="text-slate-500">{`}`}</span>
                    {"\n"}
                    <span className="text-slate-500">06</span>{" "}
                    <span className="text-purple-400">async</span>{" "}
                    <span className="text-blue-400">deploy</span> (){" "}
                    <span className="text-slate-500">{`{`}</span>
                    {"\n"}
                    <span className="text-slate-500">07</span>{" "}
                    <span className="text-purple-400">return</span>{" "}
                    <span className="text-purple-400">await</span>{" "}
                    <span className="text-cyan-400">this</span>.
                    <span className="text-yellow-200">optimize</span>();{"\n"}
                    <span className="text-slate-500">08</span>{" "}
                    <span className="text-slate-500">{`}`}</span>
                    {"\n"}
                    <span className="text-slate-500">09</span>{" "}
                    <span className="text-slate-500">{`}`}</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-slate-500 mb-8 uppercase">
            Trusted by Global Innovators
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Using Lucide icons as placeholders for logos */}
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-8 w-24 bg-white/10 rounded animate-pulse"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <p className="text-cyan-400 font-bold tracking-wider text-sm mb-3">
            OUR CAPABILITIES
          </p>
          <h2 className="text-4xl font-bold">Engineered for Performance</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-6 h-auto md:h-[600px]">
          {/* Card 1: Rapid Prototyping (Wide) */}
          <div className="md:col-span-2 bg-[#121820] border border-white/5 rounded-2xl p-8 hover:border-cyan-500/30 transition-colors group relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 group-hover:opacity-20 transition-opacity">
              {/* Abstract Speedometer Graphic */}
              <div className="w-48 h-48 rounded-full border-[16px] border-t-cyan-400 border-r-cyan-400 border-b-transparent border-l-transparent -rotate-45 translate-x-10 translate-y-10" />
            </div>
            <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center text-cyan-400 mb-6">
              <Zap size={24} />
            </div>
            <h3 className="text-2xl font-bold mb-3">Rapid Prototyping</h3>
            <p className="text-slate-400 max-w-sm">
              From initial vision to functional MVP in record time. We eliminate
              friction and accelerate your time-to-market.
            </p>
          </div>

          {/* Card 2: Scalable Architecture (Tall) */}
          <div className="md:row-span-2 bg-[#121820] border border-white/5 rounded-2xl p-8 hover:border-cyan-500/30 transition-colors flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center text-cyan-400 mb-6">
                <Layers size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-3">Scalable Architecture</h3>
              <p className="text-slate-400">
                Systems built to handle millions. We design foundations that
                grow with your user base without breaking.
              </p>
            </div>

            {/* Bar Chart Graphic */}
            <div className="mt-8 bg-[#0B0F15] p-4 rounded-xl border border-white/5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wide">
                  Global Cluster Status
                </span>
              </div>
              <div className="flex items-end gap-2 h-24">
                <div className="flex-1 bg-cyan-900/30 rounded-t h-[40%] hover:h-[60%] transition-all duration-500"></div>
                <div className="flex-1 bg-cyan-800/40 rounded-t h-[60%] hover:h-[80%] transition-all duration-500"></div>
                <div className="flex-1 bg-cyan-500 rounded-t h-[90%] shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
                <div className="flex-1 bg-cyan-700/40 rounded-t h-[50%] hover:h-[70%] transition-all duration-500"></div>
                <div className="flex-1 bg-cyan-900/30 rounded-t h-[30%] hover:h-[50%] transition-all duration-500"></div>
              </div>
            </div>
          </div>

          {/* Card 3: Product Design */}
          <div className="bg-[#121820] border border-white/5 rounded-2xl p-8 hover:border-cyan-500/30 transition-colors group">
            <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
              <PenTool size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Product Design</h3>
            <p className="text-slate-400 text-sm">UI/UX that converts.</p>
          </div>

          {/* Card 4: Cloud Native */}
          <div className="bg-[#121820] border border-white/5 rounded-2xl p-8 hover:border-cyan-500/30 transition-colors group">
            <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
              <Cloud size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Cloud Native</h3>
            <p className="text-slate-400 text-sm">Modern tech stacks.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-cyan-900/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to build the future?
          </h2>
          <p className="text-slate-400 mb-10 text-lg">
            We're currently accepting new projects for Q3. Secure your slot and
            let's build something exceptional.
          </p>
          <button className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 px-10 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] transition-all">
            Initialize Consultation
          </button>
        </div>
      </section>

      {/* Footer */}

    </div>
  );
};

export default SkryptHomepage;
