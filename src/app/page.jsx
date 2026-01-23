"use client";

import React from "react";
import {
  Terminal,
  Binary,
  Layers,
  Database,
  Shield,
  Code as CodeIcon,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="relative pt-32 pb-20 overflow-hidden font-['Space_Grotesk']">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#7cd147]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0B0F15] to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Hero Left: Text Content */}
          <div className="flex flex-col gap-8 max-w-[620px]">
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#7cd147]/30 bg-[#7cd147]/10 w-fit">
                <Terminal size={14} className="text-[#7cd147]" />
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#7cd147] uppercase">
                  v2.0 Deploy Ready
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight text-white">
                Building The Next Gen{" "}
                <span className="text-[#7cd147]">Digital Architecture.</span>
              </h1>
              <p className="text-lg text-slate-400 font-normal leading-relaxed">
                Engineering scalable solutions and cutting-edge software
                development for the modern web. We build high-performance
                digital ecosystems with a cyberpunk edge.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="flex min-w-[180px] cursor-pointer items-center justify-center rounded h-14 px-8 bg-[#7cd147] text-[#0B0F15] text-base font-bold transition-all hover:shadow-[0_0_20px_rgba(124,209,71,0.4)]">
                Start a Project
              </button>
              <button className="flex min-w-[180px] cursor-pointer items-center justify-center rounded h-14 px-8 border-2 border-slate-700 bg-transparent text-white text-base font-bold hover:bg-slate-800 transition-all">
                View Products
              </button>
            </div>

            {/* Metrics */}
            <div className="flex items-center gap-8 mt-4 pt-8 border-t border-slate-800/50">
              <Metric value="120+" label="Projects Built" />
              <Metric value="15ms" label="Avg Response" />
              <Metric value="99.9%" label="Uptime SLA" />
            </div>
          </div>

          {/* Hero Right: Interactive Terminal */}
          <div className="relative group">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-[#7cd147]/10 blur-[100px] rounded-full group-hover:bg-[#7cd147]/20 transition-colors duration-500" />

            <div className="relative w-full aspect-square max-h-[500px] rounded border border-white/10 bg-[#0d1117] overflow-hidden shadow-2xl flex flex-col">
              {/* Fake Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#2f362b]/50 border-b border-[#7cd147]/20">
                <div className="flex gap-2">
                  <div className="size-3 rounded-full bg-[#ff5f56]" />
                  <div className="size-3 rounded-full bg-[#ffbd2e]" />
                  <div className="size-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="text-[11px] font-medium text-slate-500 font-mono tracking-wider">
                  skrypt-terminal — 80x24
                </div>
                <div className="size-4" />
              </div>

              {/* Code/Terminal Content */}
              <div className="p-6 font-mono text-sm overflow-hidden flex-1 relative bg-black/40">
                {/* CRT Scanline Effect */}
                <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px]" />

                <div className="flex flex-col gap-2 relative z-0">
                  <TerminalRow
                    num="01"
                    text="skrypt init-stack --modern"
                    symbol="λ"
                  />
                  <TerminalRow
                    num="02"
                    text="Initializing project structure..."
                    color="text-slate-400"
                  />
                  <TerminalRow
                    num="03"
                    text="Next.js 14 architecture ready"
                    symbol="✔"
                  />
                  <TerminalRow
                    num="04"
                    text="Rust backend bridge established"
                    symbol="✔"
                  />
                  <TerminalRow
                    num="05"
                    text="Neon DB connected [us-east-1]"
                    symbol="✔"
                  />
                  <TerminalRow
                    num="06"
                    text="// Deploying to edge network..."
                    color="text-slate-500 italic"
                  />
                  <TerminalRow num="07" text="export const config = {" />
                  <TerminalRow num="08" text="runtime: 'edge'," indent />
                  <TerminalRow num="09" text="performance: 'ultra'" indent />
                  <TerminalRow num="10" text="};" />
                  <div className="flex gap-3 pt-2">
                    <span className="text-slate-600">11</span>
                    <span className="text-[#7cd147]">λ</span>
                    <div className="w-2 h-5 bg-[#7cd147] animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Terminal Status Bar */}
              <div className="px-4 py-1 bg-[#7cd147]/5 border-t border-[#7cd147]/10 flex justify-between items-center text-[10px] text-[#7cd147]/60 font-mono">
                <span>UTF-8</span>
                <span>Skrypt-CLI v2.4.0</span>
              </div>
            </div>

            {/* Visual Brackets */}
            <div className="absolute -bottom-6 -right-6 size-32 border-b-2 border-r-2 border-[#7cd147]/30 rounded-br opacity-50" />
            <div className="absolute -top-6 -left-6 size-32 border-t-2 border-l-2 border-[#7cd147]/30 rounded-tl opacity-50" />
          </div>
        </div>

        {/* Tech Stack Scroller */}
        <div className="mt-24 flex flex-col gap-6">
          <p className="text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase text-center">
            Engineered With
          </p>
          <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700 cursor-default">
            <TechBadge Icon={Binary} label="Rust" />
            <TechBadge Icon={Layers} label="Next.js" />
            <TechBadge Icon={Database} label="NeonDB" />
            <TechBadge Icon={Shield} label="Cloudflare" />
            <TechBadge Icon={CodeIcon} label="WebAssembly" />
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Internal Helper Components ---

function Metric({ value, label }) {
  return (
    <div className="flex flex-col">
      <span className="text-2xl font-bold text-white">{value}</span>
      <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">
        {label}
      </span>
    </div>
  );
}

function TerminalRow({
  num,
  text,
  symbol,
  color = "text-slate-300",
  indent = false,
}) {
  return (
    <div className="flex gap-3">
      <span className="text-slate-600 w-4">{num}</span>
      {symbol && <span className="text-[#7cd147]">{symbol}</span>}
      <span className={`${color} ${indent ? "pl-4" : ""}`}>
        {text}
        {indent && (
          <span className="text-[#7cd147] ml-1 font-bold">'ready'</span>
        )}
      </span>
    </div>
  );
}

function TechBadge({ Icon, label }) {
  return (
    <div className="flex items-center gap-2 group/icon">
      <Icon
        size={18}
        className="text-white group-hover/icon:text-[#7cd147] transition-colors"
      />
      <span className="font-bold text-white tracking-widest uppercase text-xs">
        {label}
      </span>
    </div>
  );
}
