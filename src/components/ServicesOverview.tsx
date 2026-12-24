"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ChevronRight } from "lucide-react";
import { SERVICE_CATEGORIES, ServiceCategory, SubService } from "@/data/servicesData";
import { getClickableCardProps } from "@/lib/cardInteraction";

interface ServicesOverviewProps {
  onSelectCategoryModal: (cat: ServiceCategory) => void;
  onSelectSubservice: (sub: SubService, cat: ServiceCategory) => void;
}

interface SignalTrack {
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

interface DivisionVisualConfig {
  image: string;
  motionAnimate: {
    scale: number[];
    x?: number[];
    y: number[];
  };
  tracks: SignalTrack[];
  stepBeacons?: { x: number; y: number }[];
}

const DIVISION_VISUALS: Record<ServiceCategory["illustrationType"], DivisionVisualConfig> = {
  strategy: {
    image: "/images/division-strategy.jpg",
    motionAnimate: { scale: [1.01, 1.035, 1.01], y: [0, -2, 0] },
    tracks: [
      {
        d: "M 146 100 L 108 66",
        stroke: "rgba(195, 10, 15, 0.34)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.4s",
        delay: 0,
        endMarker: { cx: 108, cy: 66 },
      },
      {
        d: "M 146 116 L 108 152",
        stroke: "rgba(195, 10, 15, 0.34)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.6s",
        delay: 0.45,
        endMarker: { cx: 108, cy: 152 },
      },
      {
        d: "M 174 100 L 214 66",
        stroke: "rgba(195, 10, 15, 0.34)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.5s",
        delay: 0.9,
        endMarker: { cx: 214, cy: 66 },
      },
      {
        d: "M 174 116 L 214 152",
        stroke: "rgba(195, 10, 15, 0.34)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.7s",
        delay: 1.35,
        endMarker: { cx: 214, cy: 152 },
      },
      {
        d: "M 142 108 A 18 10 0 1 0 178 108 A 18 10 0 1 0 142 108",
        stroke: "rgba(17, 24, 39, 0.2)",
        dot: "#111827",
        r: 2.4,
        dur: "3.4s",
        delay: 0.2,
        dashed: true,
      },
    ],
  },
  robotics: {
    image: "/images/division-ai.jpg",
    motionAnimate: { scale: [1.0, 1.03, 1.0], y: [0, -2, 0] },
    tracks: [
      {
        d: "M 134 80 L 116 80 L 94 58",
        stroke: "rgba(195, 10, 15, 0.32)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.4s",
        delay: 0,
        endMarker: { cx: 94, cy: 58 },
      },
      {
        d: "M 134 112 L 112 134 L 92 134",
        stroke: "rgba(195, 10, 15, 0.32)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.6s",
        delay: 0.5,
        endMarker: { cx: 92, cy: 134 },
      },
      {
        d: "M 186 80 L 204 80 L 226 58",
        stroke: "rgba(195, 10, 15, 0.32)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.5s",
        delay: 0.9,
        endMarker: { cx: 226, cy: 58 },
      },
      {
        d: "M 186 112 L 208 134 L 228 134",
        stroke: "rgba(195, 10, 15, 0.32)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.7s",
        delay: 1.3,
        endMarker: { cx: 228, cy: 134 },
      },
      {
        d: "M 148 92 A 12 7 0 1 0 172 92 A 12 7 0 1 0 148 92",
        stroke: "rgba(17, 24, 39, 0.18)",
        dot: "#111827",
        r: 2.2,
        dur: "3.0s",
        delay: 0.3,
      },
    ],
  },
  product: {
    image: "/images/division-product.jpg",
    motionAnimate: { scale: [1.0, 1.025, 1.0], y: [0, -2.5, 0] },
    tracks: [
      {
        d: "M 114 52 L 114 132",
        stroke: "rgba(195, 10, 15, 0.34)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.2s",
        delay: 0,
        startMarker: { cx: 114, cy: 52 },
        endMarker: { cx: 114, cy: 132 },
      },
      {
        d: "M 134 68 L 134 150",
        stroke: "rgba(195, 10, 15, 0.34)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.5s",
        delay: 0.45,
        startMarker: { cx: 134, cy: 68 },
        endMarker: { cx: 134, cy: 150 },
      },
      {
        d: "M 156 90 L 156 168",
        stroke: "rgba(195, 10, 15, 0.34)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.7s",
        delay: 0.9,
        startMarker: { cx: 156, cy: 90 },
        endMarker: { cx: 156, cy: 168 },
      },
      {
        d: "M 146 42 L 194 18",
        stroke: "rgba(17, 24, 39, 0.22)",
        dot: "#111827",
        r: 2.4,
        dur: "2.4s",
        delay: 0.3,
        dashed: true,
        endMarker: { cx: 194, cy: 18 },
      },
      {
        d: "M 158 76 L 214 52",
        stroke: "rgba(17, 24, 39, 0.2)",
        dot: "#111827",
        r: 2.3,
        dur: "2.6s",
        delay: 0.8,
        dashed: true,
      },
    ],
  },
  cloud: {
    image: "/images/division-cloud.jpg",
    motionAnimate: { scale: [1.01, 1.035, 1.01], x: [0, 1.5, 0], y: [0, -1.5, 0] },
    tracks: [
      {
        d: "M 82 62 L 136 96",
        stroke: "rgba(195, 10, 15, 0.34)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.3s",
        delay: 0,
        startMarker: { cx: 82, cy: 62 },
        endMarker: { cx: 136, cy: 96 },
      },
      {
        d: "M 74 72 L 128 106",
        stroke: "rgba(195, 10, 15, 0.3)",
        dot: "#C30A0F",
        r: 2.6,
        dur: "2.5s",
        delay: 0.4,
        startMarker: { cx: 74, cy: 72 },
        endMarker: { cx: 128, cy: 106 },
      },
      {
        d: "M 178 128 L 222 146",
        stroke: "rgba(195, 10, 15, 0.34)",
        dot: "#C30A0F",
        r: 2.8,
        dur: "2.2s",
        delay: 0.85,
        endMarker: { cx: 222, cy: 146 },
      },
      {
        d: "M 178 128 L 224 110 L 262 126",
        stroke: "rgba(17, 24, 39, 0.22)",
        dot: "#111827",
        r: 2.5,
        dur: "2.8s",
        delay: 1.2,
        dashed: true,
        endMarker: { cx: 262, cy: 126 },
      },
    ],
  },
  ops: {
    image: "/images/division-ops.jpg",
    motionAnimate: { scale: [1.0, 1.022, 1.0], y: [0, -2, 0] },
    tracks: [
      {
        d: "M 52 90 A 108 56 0 1 0 268 90 A 108 56 0 1 0 52 90",
        stroke: "rgba(195, 10, 15, 0.28)",
        dot: "#C30A0F",
        r: 3.0,
        dur: "4.8s",
        delay: 0,
      },
      {
        d: "M 244 90 A 84 42 0 1 1 76 90 A 84 42 0 1 1 244 90",
        stroke: "rgba(17, 24, 39, 0.2)",
        dot: "#111827",
        r: 2.5,
        dur: "4.0s",
        delay: 0.6,
        dashed: true,
      },
      {
        d: "M 114 86 A 46 24 0 1 0 206 86 A 46 24 0 1 0 114 86",
        stroke: "rgba(195, 10, 15, 0.34)",
        dot: "#C30A0F",
        r: 2.7,
        dur: "3.2s",
        delay: 0.3,
      },
    ],
  },
  marketing: {
    image: "/images/division-marketing.jpg",
    motionAnimate: { scale: [1.01, 1.04, 1.01], x: [0, 2, 0], y: [0, -2, 0] },
    tracks: [
      {
        d: "M 96 184 Q 204 140 278 6",
        stroke: "rgba(195, 10, 15, 0.36)",
        dot: "#C30A0F",
        r: 3.0,
        dur: "2.8s",
        delay: 0,
        startMarker: { cx: 96, cy: 184 },
        endMarker: { cx: 278, cy: 6 },
      },
      {
        d: "M 88 152 L 122 132 L 156 106 L 190 80 L 228 52",
        stroke: "rgba(17, 24, 39, 0.22)",
        dot: "#111827",
        r: 2.5,
        dur: "3.1s",
        delay: 0.65,
        dashed: true,
        endMarker: { cx: 228, cy: 52 },
      },
    ],
    stepBeacons: [
      { x: 88, y: 152 },
      { x: 122, y: 132 },
      { x: 156, y: 106 },
      { x: 190, y: 80 },
      { x: 228, y: 52 },
    ],
  },
};

const CATEGORY_SECTORS: Record<string, string> = {
  "ai-consulting": "FinTech · Insurance · Legal · Enterprise Tech",
  "ai-development": "Healthcare · Banking · Logistics · Telecom",
  "digital-product": "SaaS · PropTech · EdTech · E-Commerce",
  "data-cloud-devops": "Cybersecurity · Manufacturing · Energy · Finance",
  "ai-managed-services": "Enterprise SaaS · Healthcare · Retail · Telecom",
  "ai-marketing-growth": "E-Commerce · Media · Hospitality · Retail",
};

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({
  onSelectCategoryModal,
}) => {
  return (
    <section id="services-overview" className="py-10 md:py-12 bg-transparent relative overflow-hidden scroll-mt-20">
      {/* Subtle Soft Cherry Ambient Highlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 44% at 50% 38%, rgba(195, 10, 15, 0.045), transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto space-y-3 mb-6 md:mb-8">
          <div className="theme-pill">
            <Sparkles className="w-3.5 h-3.5 text-[var(--color-emerald)]" />
            <span>Complete Technology Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-forest tracking-tight">
            End-to-End Digital Engineering & AI Solutions
          </h2>
          <p className="text-base sm:text-lg text-[#1E293B] font-semibold leading-relaxed max-w-3xl mx-auto">
            Serving 16+ high-impact sectors, from FinTech, Healthcare, and SaaS to Logistics, Manufacturing, and Energy. We deliver end-to-end AI solutions from architecture blueprint to cloud launch and ongoing optimization.
          </p>
        </div>

        {/* Full-Width Edge-to-Edge Sector Pills (2 Explicit Rows) */}
        <div className="relative left-1/2 -translate-x-1/2 w-screen px-4 sm:px-6 lg:px-8 mb-8 md:mb-10 space-y-2.5 sm:space-y-3">
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {[
              { name: "FinTech", cls: "bg-blue-50 text-blue-900 border-blue-200/90 hover:bg-blue-100 hover:border-blue-300" },
              { name: "E-Commerce", cls: "bg-rose-50 text-rose-900 border-rose-200/90 hover:bg-rose-100 hover:border-rose-300" },
              { name: "SaaS", cls: "bg-indigo-50 text-indigo-900 border-indigo-200/90 hover:bg-indigo-100 hover:border-indigo-300" },
              { name: "Logistics", cls: "bg-amber-50 text-amber-900 border-amber-200/90 hover:bg-amber-100 hover:border-amber-300" },
              { name: "Real Estate", cls: "bg-orange-50 text-orange-900 border-orange-200/90 hover:bg-orange-100 hover:border-orange-300" },
              { name: "EdTech", cls: "bg-sky-50 text-sky-900 border-sky-200/90 hover:bg-sky-100 hover:border-sky-300" },
              { name: "Manufacturing", cls: "bg-slate-100 text-slate-900 border-slate-300/90 hover:bg-slate-200 hover:border-slate-400" },
              { name: "LegalTech", cls: "bg-purple-50 text-purple-900 border-purple-200/90 hover:bg-purple-100 hover:border-purple-300" },
              { name: "Media & Gaming", cls: "bg-fuchsia-50 text-fuchsia-900 border-fuchsia-200/90 hover:bg-fuchsia-100 hover:border-fuchsia-300" },
            ].map((sector) => (
              <a
                key={sector.name}
                href="#about-sectors"
                className={`text-sm sm:text-[15px] font-heading font-bold px-5 py-2.5 rounded-full border shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${sector.cls}`}
              >
                {sector.name}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {[
              { name: "Healthcare", cls: "bg-teal-50 text-teal-900 border-teal-200/90 hover:bg-teal-100 hover:border-teal-300" },
              { name: "Insurance", cls: "bg-cyan-50 text-cyan-900 border-cyan-200/90 hover:bg-cyan-100 hover:border-cyan-300" },
              { name: "Hospitality", cls: "bg-pink-50 text-pink-900 border-pink-200/90 hover:bg-pink-100 hover:border-pink-300" },
              { name: "Energy", cls: "bg-emerald-50 text-emerald-900 border-emerald-200/90 hover:bg-emerald-100 hover:border-emerald-300" },
              { name: "Telecom", cls: "bg-sky-50 text-blue-900 border-sky-200/90 hover:bg-sky-100 hover:border-sky-300" },
              { name: "Cybersecurity", cls: "bg-red-50 text-red-900 border-red-200/90 hover:bg-red-100 hover:border-red-300" },
              { name: "Marketing", cls: "bg-orange-50 text-amber-900 border-orange-200/90 hover:bg-orange-100 hover:border-orange-300" },
            ].map((sector) => (
              <a
                key={sector.name}
                href="#about-sectors"
                className={`text-sm sm:text-[15px] font-heading font-bold px-5 py-2.5 rounded-full border shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${sector.cls}`}
              >
                {sector.name}
              </a>
            ))}
          </div>
        </div>

        {/* 6 Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {SERVICE_CATEGORIES.map((cat, idx) => {
            const visual = DIVISION_VISUALS[cat.illustrationType];

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileTap={{ scale: 0.99 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                {...getClickableCardProps(() => onSelectCategoryModal(cat), `Explore ${cat.title} offerings`)}
                className="theme-card group p-5 sm:p-6 lg:p-7 flex flex-col justify-between relative overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
              >
                <div className="space-y-3.5 relative z-10">
                  {/* Visual Asset Header: Isometric Render + Locked Signal Overlay */}
                  <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-gray-100 group-hover:border-[#0A0A0A]/25 bg-white transition-colors duration-300">
                    <motion.div
                      animate={visual.motionAnimate}
                      transition={{
                        duration: 6 + idx * 0.7,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="w-full h-full relative"
                    >
                      <div className="w-full h-full relative group-hover:scale-[1.03] transition-transform duration-500">
                        <Image
                          src={visual.image}
                          alt={cat.title}
                          fill
                          className="object-cover object-center"
                        />

                        {/* Context-Matched Live Signal Overlay locked onto artwork */}
                        <svg
                          viewBox="0 0 320 200"
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          aria-hidden="true"
                        >
                          {visual.tracks.map((track, bIdx) => (
                            <g key={bIdx}>
                              <path
                                d={track.d}
                                fill="none"
                                stroke={track.stroke}
                                strokeWidth="1.25"
                                strokeDasharray={track.dashed ? "3 3" : undefined}
                              />
                              <circle r={track.r + 1.5} fill={track.dot} opacity="0.22">
                                <animateMotion
                                  dur={track.dur}
                                  begin={`${idx * 0.25 + track.delay}s`}
                                  repeatCount="indefinite"
                                  path={track.d}
                                />
                              </circle>
                              <circle r={track.r} fill={track.dot} opacity="0.9">
                                <animateMotion
                                  dur={track.dur}
                                  begin={`${idx * 0.25 + track.delay}s`}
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
                                  opacity="0.65"
                                />
                              )}
                            </g>
                          ))}

                          {visual.stepBeacons?.map((node, nIdx) => (
                            <rect
                              key={nIdx}
                              x={node.x - 3}
                              y={node.y - 3}
                              width="6"
                              height="6"
                              rx="1.5"
                              fill="#C30A0F"
                              opacity="0.65"
                            >
                              <animate
                                attributeName="opacity"
                                values="0.25;0.9;0.25"
                                dur="2.4s"
                                begin={`${nIdx * 0.45}s`}
                                repeatCount="indefinite"
                              />
                            </rect>
                          ))}
                        </svg>
                      </div>
                    </motion.div>
                  </div>

                  {/* Service Header Info */}
                  <div className="flex items-center justify-start pt-1">
                    <span className="text-xs font-semibold text-[#C30A0F] bg-red-50 px-2.5 py-1 rounded-md border border-red-200 group-hover:border-[#0A0A0A] transition-colors">
                      {cat.subservices.length} Specialized Offerings
                    </span>
                  </div>

                  {/* Category Title */}
                  <h3 className="text-[20px] sm:text-[21px] font-heading font-extrabold text-[#0B0F19] group-hover:text-[#C30A0F] leading-snug transition-colors">
                    {cat.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-[14.5px] sm:text-[15px] font-medium text-[#111827] leading-relaxed line-clamp-3">
                    {cat.shortDescription}
                  </p>

                  {/* Compact Capabilities Pills */}
                  <div className="space-y-2 pt-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#1F2937]">
                      Key Capabilities
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cat.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="text-xs font-semibold px-2.5 py-1 rounded-md bg-gray-50 text-[#0B0F19] border border-gray-200 group-hover:border-gray-300 transition-colors"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Sectors Covered in This Division */}
                  {CATEGORY_SECTORS[cat.id] && (
                    <div className="pt-1">
                      <span className="inline-block w-full truncate rounded-lg bg-red-50/75 border border-red-100 px-2.5 py-1.5 text-[11px] font-semibold text-[#9E060A]">
                        Sectors Covered: {CATEGORY_SECTORS[cat.id]}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Footer: Explore Services CTA */}
                <div className="mt-6 pt-4 border-t border-gray-200/80 flex items-center justify-between relative z-10">
                  <span className="text-sm font-bold text-[#0B0F19] group-hover:text-[#C30A0F] flex items-center gap-1.5 transition-colors">
                    <span>Explore All {cat.subservices.length} Offerings</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="w-8 h-8 rounded-full bg-red-50 group-hover:bg-[#C30A0F] group-hover:text-white text-[#C30A0F] flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
