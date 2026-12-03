"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface HeroSignalTrack {
  d: string;
  stroke: string;
  dot: string;
  r: number;
  dur: string;
  delay: number;
  dashed?: boolean;
  startMarker?: { cx: number; cy: number };
  endMarker?: { cx: number; cy: number };
}

const HERO_SIGNAL_TRACKS: HeroSignalTrack[] = [
  // Back-Left agent node <-> central chrome ring
  {
    d: "M 122 108 L 100 90",
    stroke: "rgba(195, 10, 15, 0.36)",
    dot: "#C30A0F",
    r: 2.8,
    dur: "2.3s",
    delay: 0,
    startMarker: { cx: 122, cy: 108 },
    endMarker: { cx: 100, cy: 90 },
  },
  // Front-Left agent node <-> central chrome ring
  {
    d: "M 126 134 L 100 146",
    stroke: "rgba(195, 10, 15, 0.36)",
    dot: "#C30A0F",
    r: 2.8,
    dur: "2.5s",
    delay: 0.45,
    startMarker: { cx: 126, cy: 134 },
    endMarker: { cx: 100, cy: 146 },
  },
  // Back-Right agent node <-> central chrome ring
  {
    d: "M 198 108 L 220 90",
    stroke: "rgba(195, 10, 15, 0.36)",
    dot: "#C30A0F",
    r: 2.8,
    dur: "2.4s",
    delay: 0.9,
    startMarker: { cx: 198, cy: 108 },
    endMarker: { cx: 220, cy: 90 },
  },
  // Front-Right agent node <-> central chrome ring
  {
    d: "M 194 134 L 220 146",
    stroke: "rgba(195, 10, 15, 0.36)",
    dot: "#C30A0F",
    r: 2.8,
    dur: "2.6s",
    delay: 1.35,
    startMarker: { cx: 194, cy: 134 },
    endMarker: { cx: 220, cy: 146 },
  },
  // Orbiting precision telemetry packet circling center chrome base bezel
  {
    d: "M 98 126 A 62 28 0 1 0 222 126 A 62 28 0 1 0 98 126",
    stroke: "rgba(17, 24, 39, 0.2)",
    dot: "#111827",
    r: 2.4,
    dur: "4.6s",
    delay: 0.2,
    dashed: true,
  },
];

export const Hero: React.FC = () => {
  return (
    <section className="theme-section relative pt-28 pb-10 md:pt-32 md:pb-14 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Narrative & Action Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Status Pill */}
            <div className="theme-pill">
              <span className="w-2 h-2 rounded-full bg-[#C30A0F] animate-pulse" />
              <span>AI-FIRST ENTERPRISE ENGINEERING</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-heading font-extrabold text-[#111827] leading-[1.08] tracking-tight">
              Organic Growth. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C30A0F] via-[#DC2626] to-[#9E060A]">
                Powered by Autonomous AI.
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed font-normal">
              Leveraging organic-meets-tech intelligence, Justdirect AI empowers
              enterprises to innovate, optimize, and scale through
              next-generation AI systems.
            </p>

            {/* CTA Buttons */}
            <div className="pt-1 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
              <a
                href="#contact"
                className="theme-btn-red w-full sm:w-auto px-8 py-4 text-sm group"
              >
                <span>START A PROJECT</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#services-overview"
                className="theme-btn-secondary w-full sm:w-auto px-8 py-4 group active:scale-95"
              >
                <span>Explore Our Solutions</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Matching 3D Isometric AI Core Visual Box */}
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="theme-card group p-4 sm:p-5 relative overflow-hidden">
              {/* Isometric Render Container + Pixel-Locked Live SVG Overlay */}
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-gray-100 group-hover:border-[#0A0A0A]/25 bg-white transition-colors duration-300">
                <motion.div
                  animate={{ scale: [1.0, 1.03, 1.0], y: [0, -2.5, 0] }}
                  transition={{
                    duration: 6.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-full h-full relative"
                >
                  <div className="w-full h-full relative group-hover:scale-[1.03] transition-transform duration-500">
                    <Image
                      src="/images/hero-ai-core.jpg"
                      alt="Autonomous Multi-Agent AI Neural Core Architecture"
                      fill
                      priority
                      className="object-cover object-center"
                    />

                    {/* Context-Matched Live Signal Overlay Locked onto Hero Artwork */}
                    <svg
                      viewBox="0 0 320 200"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      aria-hidden="true"
                    >
                      {HERO_SIGNAL_TRACKS.map((track, idx) => (
                        <g key={idx}>
                          <path
                            d={track.d}
                            fill="none"
                            stroke={track.stroke}
                            strokeWidth="1.25"
                            strokeDasharray={track.dashed ? "3 3" : undefined}
                          />
                          <circle r={track.r + 1.6} fill={track.dot} opacity="0.22">
                            <animateMotion
                              dur={track.dur}
                              begin={`${track.delay}s`}
                              repeatCount="indefinite"
                              path={track.d}
                            />
                          </circle>
                          <circle r={track.r} fill={track.dot} opacity="0.92">
                            <animateMotion
                              dur={track.dur}
                              begin={`${track.delay}s`}
                              repeatCount="indefinite"
                              path={track.d}
                            />
                          </circle>
                          {track.startMarker && (
                            <circle
                              cx={track.startMarker.cx}
                              cy={track.startMarker.cy}
                              r={track.r - 0.5}
                              fill={track.dot}
                              opacity="0.55"
                            />
                          )}
                          {track.endMarker && (
                            <circle
                              cx={track.endMarker.cx}
                              cy={track.endMarker.cy}
                              r={track.r - 0.5}
                              fill={track.dot}
                              opacity="0.7"
                            />
                          )}
                        </g>
                      ))}

                      {/* Central Synaptic Nucleus Pulse Beacon */}
                      <circle cx="160" cy="74" r="4" fill="#C30A0F" opacity="0.7">
                        <animate
                          attributeName="r"
                          values="3;9;3"
                          dur="2.8s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.75;0.15;0.75"
                          dur="2.8s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    </svg>
                  </div>
                </motion.div>
              </div>

              {/* Clean Architecture Card Footer Strip matching Boxes */}
              <div className="pt-3.5 mt-3.5 border-t border-gray-100 flex items-center justify-between gap-3">
                <span className="inline-block px-3 py-1 rounded-full bg-red-50 border border-red-200/80 group-hover:border-[#0A0A0A] text-[10px] font-bold text-[#C30A0F] uppercase tracking-wider transition-colors">
                  NEURAL SWARM CORE
                </span>
                <span className="text-[11px] font-mono text-gray-500">
                  Autonomous Agent Mesh · Sub-10ms Inference
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
