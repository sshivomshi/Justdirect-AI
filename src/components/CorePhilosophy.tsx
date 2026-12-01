"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Cpu,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

export const CorePhilosophy: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-driven parallax progress across this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rotateWheel1 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const rotateWheel2 = useTransform(scrollYProgress, [0, 1], [360, 240]);

  const capabilities = [
    "Deterministic Neural Reasoning",
    "Self-Healing Agent Workflows",
    "Fault-Tolerant Enterprise APIs",
    "Zero-Downtime Scalable Infrastructure",
  ];

  const cards = [
    {
      number: "01",
      tag: "AI FIRST",
      title: "Autonomous Intelligence",
      description:
        "We develop technology that transforms complex challenges into intelligent solutions through autonomous reasoning, multi-agent swarms, and predictive modeling that drive measurable operational outcomes.",
      icon: Cpu,
      metric: "Sub-10ms Inference",
    },
    {
      number: "02",
      tag: "RESILIENT SYSTEMS",
      title: "Mission-Critical Engineering",
      description:
        "AI is only as powerful as the infrastructure supporting it. We combine modern engineering practices with strict typing, clean architectures, resilient APIs, and zero-downtime fault tolerance.",
      icon: ShieldCheck,
      metric: "99.99% SLA Uptime",
    },
    {
      number: "03",
      tag: "FUTURE READY",
      title: "Scalable Transformation",
      description:
        "Modular, cloud-agnostic solutions designed to evolve seamlessly with enterprise requirements, ensuring horizontal scaling, multi-tenant governance, and lasting technological advantage.",
      icon: TrendingUp,
      metric: "Cloud-Agnostic Scale",
    },
  ];

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden bg-transparent text-[#53645A]"
    >
      {/* Top Hairline Transition Border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D8EDE2] to-transparent z-10" />

      {/* Rotating SVG Cybernetic Radar / Halo Rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden -z-10 opacity-25">
        <motion.div
          style={{ rotate: rotateWheel1 }}
          className="w-[850px] h-[850px] rounded-full border border-dashed border-[#219B65]/20 flex items-center justify-center"
        >
          <div className="w-[650px] h-[650px] rounded-full border border-[#35B979]/15" />
        </motion.div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden -z-10 opacity-15">
        <motion.div
          style={{ rotate: rotateWheel2 }}
          className="w-[1050px] h-[1050px] rounded-full border border-dotted border-[#145C3D]/20"
        />
      </div>

      {/* ─────────────────────────────────────────────────────────────
          CENTERED CORE PHILOSOPHY HEADER CONTENT
      ───────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16 md:mb-20">
          
          {/* Mint Pill Badge (Centered) */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-[#D8EDE2] text-[#0E3A26] text-xs font-bold tracking-wider uppercase shadow-xs mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-[#35B979] animate-pulse" />
            <span>OUR CORE PHILOSOPHY</span>
          </motion.div>

          {/* Bold Deep-Green Headline (Centered) */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-[#0E3A26] tracking-tight leading-[1.12] mb-6"
          >
            Technology That Moves{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#219B65] via-[#145C3D] to-[#35B979]">
              Businesses Forward.
            </span>
          </motion.h2>

          {/* Slate-Gray Centered Body Text */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl text-[#53645A] leading-relaxed max-w-3xl mx-auto font-normal mb-10"
          >
            At Justdirect AI, we architect enterprise intelligence from the silicon to the application layer. We reject superficial wrappers in favor of deterministic neural systems, self-healing multi-agent pipelines, and robust digital foundations engineered to deliver durable competitive advantage.
          </motion.p>

          {/* Centered Architecture Badges Cluster */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto"
          >
            {capabilities.map((cap, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/75 backdrop-blur-md border border-[#D8EDE2] text-xs sm:text-sm font-semibold text-[#0E3A26] shadow-xs hover:border-[#35B979] hover:bg-white/90 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="w-5 h-5 rounded-full bg-[#E6F6EE] border border-[#B7E8CE] flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#219B65]" />
                </div>
                <span>{cap}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            THREE-COLUMN CARD GRID WITH TRANSLUCENT FROSTED GLASS
        ───────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12, ease: "easeOut" }}
                className="relative group rounded-2xl p-7 sm:p-8 flex flex-col justify-between overflow-hidden bg-white/75 hover:bg-white/90 backdrop-blur-md border border-[#D8EDE2] hover:border-[#35B979] hover:ring-2 hover:ring-[#35B979]/25 shadow-[0_8px_24px_rgba(33,155,101,0.08)] hover:shadow-[0_22px_50px_rgba(33,155,101,0.22)] hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              >
                {/* Subtle Inner Ambient Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#B7E8CE]/20 via-transparent to-[#35B979]/10 pointer-events-none rounded-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Top Ambient Highlight on Card Hover */}
                <div className="absolute top-0 inset-x-6 h-1 bg-gradient-to-r from-transparent via-[#35B979] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-full" />

                <div className="relative z-10">
                  {/* Top Row: Rounded Square Icon Box on Left, Muted Green Number on Right */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-white/90 border border-[#D8EDE2] flex items-center justify-center text-[#1E8A57] shadow-xs group-hover:bg-[#219B65] group-hover:border-[#145C3D] group-hover:text-white group-hover:scale-110 group-hover:shadow-[0_8px_20px_rgba(33,155,101,0.35)] transition-all duration-300">
                      <Icon className="w-6 h-6 stroke-[1.85]" />
                    </div>
                    <span className="font-mono text-2xl font-bold text-[#219B65]/40 group-hover:text-[#219B65] group-hover:scale-105 transition-all duration-300">
                      {card.number}
                    </span>
                  </div>

                  {/* Pill Tag: Pale Mint (#E6F6EE) with Dark Green Text */}
                  <div className="mb-4">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-white/80 border border-[#D8EDE2] group-hover:border-[#35B979] text-[11px] font-bold text-[#0E3A26] uppercase tracking-wider transition-colors duration-200">
                      {card.tag}
                    </span>
                  </div>

                  {/* Bold Dark-Green Card Title */}
                  <h3 className="text-xl font-heading font-extrabold text-[#0E3A26] tracking-tight mb-3 transition-colors">
                    {card.title}
                  </h3>

                  {/* Clean Body Copy */}
                  <p className="text-sm text-[#4E6356] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Hairline Divider with Green Check Icon and Validated Architecture Label */}
                <div className="border-t border-[#D8EDE2] group-hover:border-[#A8DFC0] pt-4 mt-6 flex items-center justify-between text-xs relative z-10 transition-colors">
                  <div className="flex items-center gap-1.5 font-semibold text-[#0E3A26]">
                    <CheckCircle2 className="w-4 h-4 text-[#219B65] group-hover:scale-110 group-hover:text-[#145C3D] transition-transform" />
                    <span>Validated Architecture</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#53645A] font-medium">
                    {card.metric}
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
