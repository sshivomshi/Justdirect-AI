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
  layer: number;
}

const HERO_METRICS = [
  { value: "<10ms", label: "Neural Inference" },
  { value: "99.99%", label: "Autonomous SLA" },
  { value: "24/7", label: "Self-Healing Ops" },
];

// Coordinates calibrated precisely to /images/jd-logo-3d.jpg in 320x200 viewBox
const HERO_SIGNAL_TRACKS: HeroSignalTrack[] = [
  // J frosted-glass crimson core light tube
  {
    d: "M 110 40 L 138 40 L 138 118 L 120 134 L 94 134 L 69 113 L 69 98",
    stroke: "rgba(195, 10, 15, 0.34)",
    dot: "#C30A0F",
    r: 2.5,
    dur: "3.1s",
    delay: 0,
    startMarker: { cx: 110, cy: 40 },
    endMarker: { cx: 69, cy: 98 },
    layer: 0,
  },
  // D frosted-glass crimson core light tube
  {
    d: "M 176 58 L 176 40 L 226 40 L 252 64 L 252 114 L 226 136 L 176 136 L 176 116",
    stroke: "rgba(195, 10, 15, 0.34)",
    dot: "#C30A0F",
    r: 2.5,
    dur: "3.4s",
    delay: 0.45,
    startMarker: { cx: 176, cy: 58 },
    endMarker: { cx: 176, cy: 116 },
    layer: 0,
  },
  // Left beveled hardware skirt crimson seam
  {
    d: "M 64 130 L 90 156 L 128 156 L 154 128",
    stroke: "rgba(195, 10, 15, 0.32)",
    dot: "#C30A0F",
    r: 2.2,
    dur: "2.6s",
    delay: 0.25,
    layer: 1,
  },
  // Right beveled hardware skirt crimson seam
  {
    d: "M 158 156 L 236 156 L 265 130",
    stroke: "rgba(195, 10, 15, 0.32)",
    dot: "#C30A0F",
    r: 2.2,
    dur: "2.6s",
    delay: 0.9,
    layer: 1,
  },
  // Central CNC chamfered interlock spine bridging J and D
  {
    d: "M 150 84 L 196 84",
    stroke: "rgba(17, 24, 39, 0.26)",
    dot: "#111827",
    r: 2.3,
    dur: "2.2s",
    delay: 0.65,
    layer: 2,
  },
];

export const Hero: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<number>(0);
  const [burstCount, setBurstCount] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Smooth spring-damped cursor tracking for frameless 3D perspective tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 170, damping: 20, mass: 0.55 };
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleLogoClick = () => {
    setBurstCount((c) => c + 1);
    setActiveLayer((prev) => (prev + 1) % 3);
  };

  return (
    <section className="theme-section relative min-h-screen pt-28 pb-12 md:pt-32 md:pb-16 overflow-hidden bg-transparent">
      {/* Matching Subtle Cherry Ambient Bloom */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 72% 45%, rgba(195, 10, 15, 0.075), transparent 72%)",
        }}
        aria-hidden="true"
      />
      <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Narrative, Action Buttons & AI Metrics */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-[3.6rem] font-heading font-extrabold text-[#111827] leading-[1.08] tracking-tight">
              Smart Solutions <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C30A0F] via-[#DC2626] to-[#9E060A]">
                Powered by Autonomous AI
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed font-medium">
              We design, build, and scale multi-agent AI platforms, modern web
              &amp; mobile products, and cloud infrastructure for high-growth teams.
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
            <div className="pt-6 mt-2 border-t border-gray-200/80 grid grid-cols-3 gap-6 sm:gap-8 w-full max-w-md">
              {HERO_METRICS.map((item) => (
                <div key={item.label} className="text-center lg:text-left">
                  <div className="text-lg sm:text-xl font-heading font-extrabold text-[#111827] tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-[11px] font-medium text-bodyText-muted mt-0.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Enlarged Frameless Interactive 3D JD Monogram Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex items-center justify-center"
          >
            <div style={{ perspective: 1100 }} className="w-full max-w-[660px]">
              <motion.div
                ref={stageRef}
                role="button"
                tabIndex={0}
                aria-label="Justdirect AI combined JD 3D monogram — hover to tilt, click to pulse"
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
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                  maskImage:
                    "radial-gradient(ellipse 78% 74% at 50% 48%, black 54%, transparent 90%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 78% 74% at 50% 48%, black 54%, transparent 90%)",
                }}
                whileTap={{ scale: 0.965 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="relative w-full aspect-[16/10] cursor-pointer select-none focus:outline-none"
              >
                {/* Video-Like Smooth Floating & Scaling Monogram Stage */}
                <motion.div
                  animate={{
                    scale: isHovered ? [1.06, 1.1, 1.06] : [1.02, 1.06, 1.02],
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: isHovered ? 3.8 : 5.8,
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
                    className="object-cover object-center contrast-[1.05] brightness-[1.03] mix-blend-multiply"
                  />

                  {/* Pixel-Locked Neural Fiber & Orbital Calibration Signals */}
                  <svg
                    viewBox="0 0 320 200"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    {HERO_SIGNAL_TRACKS.map((track, idx) => {
                      const isEmphasized = track.layer === activeLayer || isHovered;
                      return (
                        <g key={idx} opacity={isEmphasized ? 1 : 0.7}>
                          <path
                            d={track.d}
                            fill="none"
                            stroke={track.stroke}
                            strokeWidth={isEmphasized ? "1.5" : "1.05"}
                            strokeDasharray={track.dashed ? "3 3" : undefined}
                          />
                          <circle
                            r={isEmphasized ? track.r + 2.1 : track.r + 1.3}
                            fill={track.dot}
                            opacity={isEmphasized ? "0.3" : "0.16"}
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
                              opacity="0.72"
                            />
                          )}
                        </g>
                      );
                    })}

                    {/* Subtle CNC Interlock Bridge Core Pulse */}
                    <circle cx="155" cy="84" r="3" fill="#C30A0F" opacity="0.65">
                      <animate
                        attributeName="r"
                        values="2;6.5;2"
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
                </motion.div>

                {/* Click-Triggered Expanding Crimson Energy Shockwave Rings */}
                <AnimatePresence>
                  {burstCount > 0 && (
                    <motion.span
                      key={burstCount}
                      initial={{ scale: 0.15, opacity: 0.8 }}
                      animate={{ scale: 2.3, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border-2 border-[#C30A0F]/65 bg-[#C30A0F]/10 pointer-events-none"
                    />
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
