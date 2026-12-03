"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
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

// Coordinates calibrated precisely to /images/jd-logo-3d.jpg in 320x200 viewBox
const HERO_SIGNAL_TRACKS: HeroSignalTrack[] = [
  // J vertical neural channel sweeping down into J curved hook
  {
    d: "M 140 38 L 140 106 Q 138 134 106 122",
    stroke: "rgba(195, 10, 15, 0.34)",
    dot: "#C30A0F",
    r: 2.7,
    dur: "2.8s",
    delay: 0,
    startMarker: { cx: 140, cy: 38 },
    endMarker: { cx: 106, cy: 122 },
    layer: "orchestrator",
  },
  // Interlocking J->D bridge flowing along the outer D loop
  {
    d: "M 140 94 Q 156 88 166 76 L 166 42 Q 214 38 220 84 Q 216 130 166 130 L 166 90",
    stroke: "rgba(195, 10, 15, 0.34)",
    dot: "#C30A0F",
    r: 2.7,
    dur: "3.4s",
    delay: 0.45,
    startMarker: { cx: 140, cy: 94 },
    layer: "orchestrator",
  },
  // Circular pedestal crimson calibration bezel track
  {
    d: "M 105 152 A 55 12 0 1 0 215 152 A 55 12 0 1 0 105 152",
    stroke: "rgba(17, 24, 39, 0.22)",
    dot: "#111827",
    r: 2.3,
    dur: "4.6s",
    delay: 0.2,
    dashed: true,
    layer: "guardrails",
  },
  // 4 Floor circuit leads radiating outward from chrome pedestal
  {
    d: "M 118 164 L 98 178",
    stroke: "rgba(195, 10, 15, 0.38)",
    dot: "#C30A0F",
    r: 2.4,
    dur: "2.1s",
    delay: 0.15,
    endMarker: { cx: 98, cy: 178 },
    layer: "rag",
  },
  {
    d: "M 104 148 L 91 144",
    stroke: "rgba(195, 10, 15, 0.34)",
    dot: "#C30A0F",
    r: 2.2,
    dur: "2.2s",
    delay: 0.6,
    endMarker: { cx: 91, cy: 144 },
    layer: "rag",
  },
  {
    d: "M 200 163 L 222 178",
    stroke: "rgba(195, 10, 15, 0.38)",
    dot: "#C30A0F",
    r: 2.4,
    dur: "2.1s",
    delay: 1.0,
    endMarker: { cx: 222, cy: 178 },
    layer: "rag",
  },
  {
    d: "M 216 148 L 228 144",
    stroke: "rgba(195, 10, 15, 0.34)",
    dot: "#C30A0F",
    r: 2.2,
    dur: "2.2s",
    delay: 1.4,
    endMarker: { cx: 228, cy: 144 },
    layer: "rag",
  },
];

export const Hero: React.FC = () => {
  const [activeSystemIdx, setActiveSystemIdx] = useState<number>(0);
  const [burstCount, setBurstCount] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const showcaseRef = useRef<HTMLDivElement | null>(null);

  const activeSystem = AI_SUBSYSTEMS[activeSystemIdx];

  // Smooth spring-damped cursor tracking for responsive 3D perspective tilt + specular sheen
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 22, mass: 0.5 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig);
  const sheenX = useSpring(useTransform(mouseX, [-0.5, 0.5], [15, 85]), springConfig);
  const sheenY = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, 85]), springConfig);
  const sheenBackground = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle 220px at ${x}% ${y}%, rgba(255,255,255,0.65), rgba(195,10,15,0.06) 45%, transparent 72%)`
  );

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = showcaseRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleLogoClick = () => {
    setBurstCount((c) => c + 1);
    setActiveSystemIdx((prev) => (prev + 1) % AI_SUBSYSTEMS.length);
  };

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

          {/* Right Column: Interactive Combined J+D Monogram AI Showcase Box */}
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="theme-card group p-4 sm:p-5 relative overflow-hidden">
              {/* Top Brand Monogram Telemetry Bar */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C30A0F] animate-pulse" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#111827]">
                    JD · Autonomous AI Core
                  </span>
                </div>
                <span className="text-[10px] font-mono font-semibold text-[#C30A0F] bg-red-50 px-2.5 py-0.5 rounded-full border border-red-200/70">
                  {activeSystem.metric}
                </span>
              </div>

              {/* 3D Magnetic Tilt + Click-to-Pulse JD Monogram Stage */}
              <div style={{ perspective: 1000 }}>
                <motion.div
                  ref={showcaseRef}
                  role="button"
                  tabIndex={0}
                  aria-label="Interactive JD 3D Monogram — Hover to tilt, click to cycle AI subsystem"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseMove={handlePointerMove}
                  onMouseLeave={handlePointerLeave}
                  onClick={handleLogoClick}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleLogoClick();
                    }
                  }}
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  whileTap={{ scale: 0.975 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-gray-100 hover:border-[#0A0A0A]/30 bg-white transition-colors duration-300 cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
                >
                  {/* Video-Like Smooth Ambient Breathing Wrapper */}
                  <motion.div
                    animate={{
                      scale: isHovered ? [1.02, 1.045, 1.02] : [1.0, 1.028, 1.0],
                      y: [0, -3, 0],
                    }}
                    transition={{
                      duration: isHovered ? 4.2 : 6.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-full h-full relative"
                  >
                    <Image
                      src="/images/jd-logo-3d.jpg"
                      alt="Justdirect AI Combined JD 3D Monogram"
                      fill
                      priority
                      className="object-cover object-center transition-transform duration-500"
                    />

                    {/* Soft Interactive Specular Sheen Following Cursor on Hover */}
                    <motion.div
                      className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                      style={{
                        opacity: isHovered ? 0.45 : 0,
                        background: sheenBackground,
                      }}
                    />

                    {/* Pixel-Locked Neural Fiber Overlays & Click Shockwave */}
                    <svg
                      viewBox="0 0 320 200"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      aria-hidden="true"
                    >
                      {HERO_SIGNAL_TRACKS.map((track, idx) => {
                        const isEmphasized = track.layer === activeSystem.id || isHovered;
                        return (
                          <g key={idx} opacity={isEmphasized ? 1 : 0.65}>
                            <path
                              d={track.d}
                              fill="none"
                              stroke={track.stroke}
                              strokeWidth={isEmphasized ? "1.45" : "1.05"}
                              strokeDasharray={track.dashed ? "3 3" : undefined}
                            />
                            <circle
                              r={isEmphasized ? track.r + 2.0 : track.r + 1.3}
                              fill={track.dot}
                              opacity={isEmphasized ? "0.28" : "0.16"}
                            >
                              <animateMotion
                                dur={track.dur}
                                begin={`${track.delay}s`}
                                repeatCount="indefinite"
                                path={track.d}
                              />
                            </circle>
                            <circle
                              r={isEmphasized ? track.r + 0.3 : track.r}
                              fill={track.dot}
                              opacity="0.94"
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

                      {/* Subtle Center Interlock Core Pulse */}
                      <circle cx="158" cy="86" r="3.5" fill="#C30A0F" opacity="0.6">
                        <animate
                          attributeName="r"
                          values="2.5;7;2.5"
                          dur="2.8s"
                          repeatCount="indefinite"
                        />
                        <animate
                          attributeName="opacity"
                          values="0.7;0.15;0.7"
                          dur="2.8s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    </svg>
                  </motion.div>

                  {/* Click-Triggered Expanding Crimson Pulse Burst */}
                  <AnimatePresence>
                    {burstCount > 0 && (
                      <motion.span
                        key={burstCount}
                        initial={{ scale: 0.15, opacity: 0.75 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full border-2 border-[#C30A0F]/60 bg-[#C30A0F]/10 pointer-events-none"
                      />
                    )}
                  </AnimatePresence>

                  {/* Subtle Hover Prompt Pill Bottom-Right Inside Frame */}
                  <div
                    className={`absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/90 border border-gray-200 text-[9px] font-mono font-bold text-[#111827] shadow-sm transition-all duration-300 pointer-events-none ${
                      isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
                    }`}
                  >
                    CLICK TO PULSE CORE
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
                        onClick={() => {
                          setActiveSystemIdx(idx);
                          setBurstCount((c) => c + 1);
                        }}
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
