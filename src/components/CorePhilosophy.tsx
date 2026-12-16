"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getClickableCardProps, scrollToSection } from "@/lib/cardInteraction";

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

/** Per-card SVG signal tracks tailored to each illustration's geometry and concept. */
const CARD_OVERLAY_TRACKS: Record<string, SignalTrack[]> = {
  // Card 01: Radial neural processor traces fanning out from central AI chip
  "01": [
    {
      d: "M160 100 C115 100, 95 45, 42 40",
      stroke: "rgba(195, 10, 15, 0.24)",
      dot: "#C30A0F",
      r: 3,
      dur: "2.6s",
      delay: 0,
      endMarker: { cx: 42, cy: 40 },
    },
    {
      d: "M160 100 C115 100, 95 155, 42 160",
      stroke: "rgba(10, 10, 10, 0.16)",
      dot: "#111827",
      r: 2.5,
      dur: "3.1s",
      delay: 0.7,
      endMarker: { cx: 42, cy: 160 },
    },
    {
      d: "M160 100 C205 100, 225 45, 278 40",
      stroke: "rgba(195, 10, 15, 0.24)",
      dot: "#C30A0F",
      r: 3,
      dur: "2.8s",
      delay: 0.3,
      endMarker: { cx: 278, cy: 40 },
    },
    {
      d: "M160 100 C205 100, 225 155, 278 160",
      stroke: "rgba(195, 10, 15, 0.24)",
      dot: "#EF4444",
      r: 3,
      dur: "2.4s",
      delay: 1.1,
      endMarker: { cx: 278, cy: 160 },
    },
  ],
  // Card 02: 3D gyroscopic planetary orbits circling the translucent shield figure (center ~162, 56)
  "02": [
    {
      d: "M 92 79 A 74 22 -18 1 0 232 33 A 74 22 -18 1 0 92 79",
      stroke: "rgba(195, 10, 15, 0.34)",
      dot: "#C30A0F",
      r: 3.2,
      dur: "3.8s",
      delay: 0,
    },
    {
      d: "M 232 79 A 74 22 18 1 1 92 33 A 74 22 18 1 1 232 79",
      stroke: "rgba(17, 24, 39, 0.24)",
      dot: "#111827",
      r: 2.8,
      dur: "4.6s",
      delay: 1.1,
    },
    {
      d: "M 96 58 A 66 20 0 1 0 228 58 A 66 20 0 1 0 96 58",
      stroke: "rgba(239, 68, 68, 0.24)",
      dot: "#EF4444",
      r: 2.8,
      dur: "5.4s",
      delay: 2.2,
      dashed: true,
    },
  ],
  // Card 03: Diagonal bottom-left to top-right modular cube scaling tracks
  "03": [
    {
      d: "M 42 186 C 115 150, 190 106, 286 48",
      stroke: "rgba(195, 10, 15, 0.26)",
      dot: "#C30A0F",
      r: 3,
      dur: "2.8s",
      delay: 0,
      startMarker: { cx: 42, cy: 186 },
      endMarker: { cx: 286, cy: 48 },
    },
    {
      d: "M 54 162 C 124 122, 188 80, 274 22",
      stroke: "rgba(239, 68, 68, 0.3)",
      dot: "#EF4444",
      r: 3.4,
      dur: "2.3s",
      delay: 0.5,
      endMarker: { cx: 274, cy: 22 },
    },
    {
      d: "M 72 128 C 134 92, 186 58, 248 16",
      stroke: "rgba(17, 24, 39, 0.18)",
      dot: "#111827",
      r: 2.5,
      dur: "3.1s",
      delay: 1.0,
      dashed: true,
      endMarker: { cx: 248, cy: 16 },
    },
  ],
};

export const CorePhilosophy: React.FC = () => {

  const capabilities = [
    { label: "Deterministic Neural Reasoning", target: "services-overview" },
    { label: "Self-Healing Agent Workflows", target: "process" },
    { label: "Fault-Tolerant Enterprise APIs", target: "services-overview" },
    { label: "Zero-Downtime Scalable Cloud", target: "engagement" },
  ];

  const cards = [
    {
      number: "01",
      tag: "AI FIRST",
      title: "Autonomous Intelligence",
      description:
        "We develop technology that transforms complex challenges into intelligent solutions through autonomous reasoning, multi-agent swarms, and predictive modeling that drive measurable operational outcomes.",
      image: "/images/philosophy-autonomous.jpg",
      metric: "Sub-10ms Inference",
      target: "services-overview",
    },
    {
      number: "02",
      tag: "RESILIENT SYSTEMS",
      title: "Mission-Critical Engineering",
      description:
        "AI is only as powerful as the infrastructure supporting it. We combine modern engineering practices with strict typing, clean architectures, resilient APIs, and zero-downtime fault tolerance.",
      image: "/images/philosophy-engineering.jpg",
      metric: "99.99% SLA Uptime",
      target: "process",
    },
    {
      number: "03",
      tag: "FUTURE READY",
      title: "Scalable Transformation",
      description:
        "Modular, cloud-agnostic solutions designed to evolve seamlessly with enterprise requirements, ensuring horizontal scaling, multi-tenant governance, and lasting technological advantage.",
      image: "/images/philosophy-scalable.jpg",
      metric: "Cloud-Agnostic Scale",
      target: "engagement",
    },
  ];

  return (
    <section
      id="philosophy"
      className="pt-6 pb-12 md:pt-8 md:pb-14 relative overflow-hidden bg-transparent text-[var(--text-secondary)] scroll-mt-20"
    >
      {/* Top Hairline Transition Border */}
      <div className="absolute top-0 inset-x-0 h-px bg-slate-900/[0.06] z-10" />

      {/* ─────────────────────────────────────────────────────────────
          CENTERED HEADER + 4-COLUMN ARCHITECTURAL STRIP
      ───────────────────────────────────────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-heading font-extrabold tracking-tight leading-[1.12] mb-5 overflow-hidden">
            <motion.span
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block text-[#111827] hover:text-[#C30A0F] transition-colors duration-200 cursor-default"
            >
              Technology That Moves
            </motion.span>{" "}
            <br className="hidden sm:block" />
            <motion.span
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#C30A0F] via-[#DC2626] to-[#9E060A]"
            >
              Businesses Forward.
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto font-normal"
          >
            We engineer dependable, enterprise-grade AI built to perform at scale — combining autonomous multi-agent workflows with resilient cloud infrastructure.
          </motion.p>
        </div>

        {/* Full-Width 4-Column Symmetrical Capability Bar with Staggered Slide */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 md:mb-10">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.label}
              initial={{ opacity: 0, x: -16, y: 14 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              whileTap={{ scale: 0.985 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
              {...getClickableCardProps(() => scrollToSection(cap.target), cap.label)}
              className="group h-full flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-gray-200 shadow-xs hover:border-[#0A0A0A] hover:shadow-card hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
            >
              <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-200 group-hover:bg-[#C30A0F] group-hover:border-[#0A0A0A] flex items-center justify-center flex-shrink-0 transition-all duration-200">
                <CheckCircle2 className="w-4 h-4 text-[#C30A0F] group-hover:text-white transition-colors duration-200" />
              </div>
              <span className="text-[13.5px] font-bold text-[#111827] group-hover:text-[#C30A0F] leading-snug transition-colors duration-200">
                {cap.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* ─────────────────────────────────────────────────────────────
            THREE-COLUMN CLEAN WHITE CARD GRID
        ───────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
          {cards.map((card, idx) => {
            return (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileTap={{ scale: 0.99 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12, ease: "easeOut" }}
                {...getClickableCardProps(() => scrollToSection(card.target), `Explore ${card.title}`)}
                className="theme-card group p-6 sm:p-7 lg:p-8 flex flex-col justify-between relative overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
              >
                <div className="relative z-10">
                  {/* Top Card Image with Locked Ambient Motion + Signal Overlay */}
                  <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-gray-100 group-hover:border-[#0A0A0A]/25 bg-white mb-6 transition-colors duration-300">
                    <motion.div
                      animate={
                        card.number === "02"
                          ? { scale: [1.0, 1.025, 1.0], y: [0, -2, 0] }
                          : card.number === "03"
                          ? { scale: [1.01, 1.04, 1.01], x: [0, 2, 0], y: [0, -2, 0] }
                          : { scale: [1.01, 1.04, 1.01], y: [0, -2, 0] }
                      }
                      transition={{
                        duration: 6 + idx * 0.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="w-full h-full relative"
                    >
                      <div className="w-full h-full relative group-hover:scale-[1.03] transition-transform duration-500">
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          className="object-cover object-center"
                        />

                        {/* Context-Matched Live Signal Overlay locked onto artwork */}
                        <svg
                          viewBox="0 0 320 200"
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          aria-hidden="true"
                        >
                          {(CARD_OVERLAY_TRACKS[card.number] ?? []).map((track, bIdx) => (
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
                                  begin={`${idx * 0.3 + track.delay}s`}
                                  repeatCount="indefinite"
                                  path={track.d}
                                />
                              </circle>
                              <circle r={track.r} fill={track.dot} opacity="0.9">
                                <animateMotion
                                  dur={track.dur}
                                  begin={`${idx * 0.3 + track.delay}s`}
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

                          {/* Card 03 Extra Cascading Cube Beacon Nodes climbing diagonally */}
                          {card.number === "03" &&
                            [
                              { x: 102, y: 135 },
                              { x: 158, y: 98 },
                              { x: 214, y: 60 },
                            ].map((node, nIdx) => (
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
                                  begin={`${nIdx * 0.55}s`}
                                  repeatCount="indefinite"
                                />
                              </rect>
                            ))}
                        </svg>
                      </div>
                    </motion.div>
                  </div>

                  {/* Pill Tag */}
                  <div className="mb-4">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 border border-red-200/80 group-hover:border-[#0A0A0A] text-xs font-bold text-[#C30A0F] uppercase tracking-wider transition-colors duration-200">
                      {card.tag}
                    </span>
                  </div>

                  {/* Bold Card Title */}
                  <h3 className="text-[22px] sm:text-2xl font-heading font-extrabold text-[#0B0F19] group-hover:text-[#C30A0F] hover:text-[#C30A0F] tracking-tight mb-3.5 transition-colors duration-200">
                    {card.title}
                  </h3>

                  {/* Clean Crisp Dark Body Copy */}
                  <p className="text-[15.5px] sm:text-base font-medium text-[#111827] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Hairline Divider */}
                <div className="border-t border-gray-200/80 pt-5 mt-7 flex items-center justify-between text-xs relative z-10 transition-colors">
                  <div className="flex items-center gap-2 font-bold text-[#0B0F19] text-[13px]">
                    <CheckCircle2 className="w-4 h-4 text-[#C30A0F]" />
                    <span>Validated Architecture</span>
                  </div>
                  <span className="text-xs font-mono text-[#111827] group-hover:text-[#C30A0F] font-bold inline-flex items-center gap-1 transition-colors">
                    <span>{card.metric}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
