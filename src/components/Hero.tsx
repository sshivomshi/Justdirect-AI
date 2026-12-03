"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Cpu, Database, ShieldCheck } from "lucide-react";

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
  layer: "orchestrator" | "rag" | "guardrails";
}

interface AiSubsystem {
  id: "orchestrator" | "rag" | "guardrails";
  label: string;
  tag: string;
  detail: string;
  metric: string;
  icon: React.ComponentType<{ className?: string }>;
}

const AI_SUBSYSTEMS: AiSubsystem[] = [
  {
    id: "orchestrator",
    label: "Multi-Agent Core",
    tag: "STATEFUL REASONING",
    detail:
      "Autonomous task decomposition, tool routing, and stateful multi-agent execution.",
    metric: "4.2x Workflow Velocity",
    icon: Cpu,
  },
  {
    id: "rag",
    label: "Vector RAG Mesh",
    tag: "HYBRID MEMORY",
    detail:
      "Dense semantic + keyword retrieval grounding responses across enterprise datasets.",
    metric: "<10ms Retrieval Latency",
    icon: Database,
  },
  {
    id: "guardrails",
    label: "Eval Guardrails",
    tag: "DETERMINISTIC SAFETY",
    detail:
      "Schema validation, hallucination scoring, and zero-trust runtime audit trails.",
    metric: "99.99% Runtime SLA",
    icon: ShieldCheck,
  },
];

const HERO_METRICS = [
  { value: "<10ms", label: "Neural Inference" },
  { value: "99.99%", label: "Autonomous SLA" },
  { value: "24/7", label: "Self-Healing Ops" },
];

const HERO_SIGNAL_TRACKS: HeroSignalTrack[] = [
  {
    d: "M 122 108 L 100 90",
    stroke: "rgba(195, 10, 15, 0.36)",
    dot: "#C30A0F",
    r: 2.8,
    dur: "2.3s",
    delay: 0,
    startMarker: { cx: 122, cy: 108 },
    endMarker: { cx: 100, cy: 90 },
    layer: "orchestrator",
  },
  {
    d: "M 126 134 L 100 146",
    stroke: "rgba(195, 10, 15, 0.36)",
    dot: "#C30A0F",
    r: 2.8,
    dur: "2.5s",
    delay: 0.45,
    startMarker: { cx: 126, cy: 134 },
    endMarker: { cx: 100, cy: 146 },
    layer: "rag",
  },
  {
    d: "M 198 108 L 220 90",
    stroke: "rgba(195, 10, 15, 0.36)",
    dot: "#C30A0F",
    r: 2.8,
    dur: "2.4s",
    delay: 0.9,
    startMarker: { cx: 198, cy: 108 },
    endMarker: { cx: 220, cy: 90 },
    layer: "orchestrator",
  },
  {
    d: "M 194 134 L 220 146",
    stroke: "rgba(195, 10, 15, 0.36)",
    dot: "#C30A0F",
    r: 2.8,
    dur: "2.6s",
    delay: 1.35,
    startMarker: { cx: 194, cy: 134 },
    endMarker: { cx: 220, cy: 146 },
    layer: "rag",
  },
  {
    d: "M 98 126 A 62 28 0 1 0 222 126 A 62 28 0 1 0 98 126",
    stroke: "rgba(17, 24, 39, 0.24)",
    dot: "#111827",
    r: 2.4,
    dur: "4.6s",
    delay: 0.2,
    dashed: true,
    layer: "guardrails",
  },
];

export const Hero: React.FC = () => {
  const [activeSystemIdx, setActiveSystemIdx] = useState<number>(0);
  const activeSystem = AI_SUBSYSTEMS[activeSystemIdx];

  return (
    <section className="theme-section relative pt-28 pb-10 md:pt-32 md:pb-14 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Narrative, Action Buttons & AI Telemetry Metrics */}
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
              enterprises to architect autonomous agent networks, scalable data
              pipelines, and fault-tolerant AI systems.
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

            {/* Clean AI Performance & Reliability Proof Strip */}
            <div className="pt-5 mt-1 border-t border-gray-100 grid grid-cols-3 gap-5 sm:gap-8 w-full max-w-lg">
              {HERO_METRICS.map((item) => (
                <div key={item.label} className="text-center lg:text-left">
                  <div className="text-lg sm:text-xl font-heading font-extrabold text-[#111827] tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-[11px] font-medium text-gray-500 mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Isometric AI Neural Core Card */}
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="theme-card group p-4 sm:p-5 relative overflow-hidden">
              {/* Top Telemetry Status Header inside Card */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C30A0F] animate-pulse" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#111827]">
                    AI Neural Swarm Engine
                  </span>
                </div>
                <span className="text-[10px] font-mono font-semibold text-[#C30A0F] bg-red-50 px-2.5 py-0.5 rounded-full border border-red-200/70">
                  {activeSystem.metric}
                </span>
              </div>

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
                      {HERO_SIGNAL_TRACKS.map((track, idx) => {
                        const isEmphasized = track.layer === activeSystem.id;
                        return (
                          <g key={idx} opacity={isEmphasized ? 1 : 0.65}>
                            <path
                              d={track.d}
                              fill="none"
                              stroke={track.stroke}
                              strokeWidth={isEmphasized ? "1.6" : "1.1"}
                              strokeDasharray={track.dashed ? "3 3" : undefined}
                            />
                            <circle
                              r={isEmphasized ? track.r + 2.2 : track.r + 1.4}
                              fill={track.dot}
                              opacity={isEmphasized ? "0.3" : "0.18"}
                            >
                              <animateMotion
                                dur={track.dur}
                                begin={`${track.delay}s`}
                                repeatCount="indefinite"
                                path={track.d}
                              />
                            </circle>
                            <circle
                              r={isEmphasized ? track.r + 0.4 : track.r}
                              fill={track.dot}
                              opacity="0.95"
                            >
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
                        );
                      })}

                      {/* Central Synaptic Nucleus Pulse Beacon */}
                      <circle cx="160" cy="74" r="4" fill="#C30A0F" opacity="0.75">
                        <animate
                          attributeName="r"
                          values="3;10;3"
                          dur="2.6s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.8;0.15;0.8"
                          dur="2.6s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    </svg>
                  </div>
                </motion.div>
              </div>

              {/* Interactive AI Architecture Subsystem Selector + Live Detail Strip */}
              <div className="pt-3.5 mt-3.5 border-t border-gray-100 space-y-2.5">
                <div className="grid grid-cols-3 gap-2">
                  {AI_SUBSYSTEMS.map((sub, idx) => {
                    const isSelected = idx === activeSystemIdx;
                    const Icon = sub.icon;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setActiveSystemIdx(idx)}
                        className={`px-2.5 py-2 rounded-lg border text-left transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                          isSelected
                            ? "bg-[#111827] text-white border-[#111827] shadow-sm"
                            : "bg-gray-50/80 text-[#111827] border-gray-200 hover:border-[#C30A0F]/60 hover:bg-white"
                        }`}
                      >
                        <Icon
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isSelected ? "text-[#F87171]" : "text-[#C30A0F]"
                          }`}
                        />
                        <span className="text-[11px] font-bold truncate">
                          {sub.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Detail Caption for Active Subsystem */}
                <div className="min-h-[38px] flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSystem.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 w-full bg-gray-50/80 px-3 py-2 rounded-lg border border-gray-100"
                    >
                      <span className="text-[11px] text-gray-600 leading-snug">
                        {activeSystem.detail}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[#C30A0F] shrink-0">
                        {activeSystem.tag}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
