"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

const JustdirectBrandIcon: React.FC<{ className?: string }> = () => (
  <svg
    viewBox="0 0 40 40"
    className="w-8 h-8 select-none"
    aria-label="Justdirect AI Logo"
    role="img"
  >
    <text
      x="5"
      y="23"
      fill="#111827"
      fontFamily="var(--font-sora), var(--font-manrope), sans-serif"
      fontSize="13.5"
      fontWeight="600"
      letterSpacing="-0.5"
    >
      jd
    </text>
    <text
      x="20.5"
      y="23"
      fill="#C30A0F"
      fontFamily="var(--font-sora), var(--font-manrope), sans-serif"
      fontSize="13.5"
      fontWeight="800"
      letterSpacing="-0.5"
    >
      AI
    </text>
    <circle cx="9" cy="29.5" r="1.2" fill="#C30A0F" />
    <circle cx="14" cy="29.5" r="1.2" fill="#C30A0F" />
    <circle cx="19" cy="29.5" r="1.2" fill="#C30A0F" />
    <rect x="23.5" y="28.6" width="11" height="1.8" rx="0.9" fill="#C30A0F" />
  </svg>
);

export const CorePhilosophy: React.FC = () => {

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
      icon: JustdirectBrandIcon,
      isBrandLogo: true,
      metric: "Sub-10ms Inference",
    },
    {
      number: "02",
      tag: "RESILIENT SYSTEMS",
      title: "Mission-Critical Engineering",
      description:
        "AI is only as powerful as the infrastructure supporting it. We combine modern engineering practices with strict typing, clean architectures, resilient APIs, and zero-downtime fault tolerance.",
      icon: ShieldCheck,
      isBrandLogo: false,
      metric: "99.99% SLA Uptime",
    },
    {
      number: "03",
      tag: "FUTURE READY",
      title: "Scalable Transformation",
      description:
        "Modular, cloud-agnostic solutions designed to evolve seamlessly with enterprise requirements, ensuring horizontal scaling, multi-tenant governance, and lasting technological advantage.",
      icon: TrendingUp,
      isBrandLogo: false,
      metric: "Cloud-Agnostic Scale",
    },
  ];

  return (
    <section
      id="philosophy"
      className="py-14 md:py-16 relative overflow-hidden bg-white text-[var(--text-secondary)]"
    >
      {/* Top Hairline Transition Border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gray-100 z-10" />

      {/* ─────────────────────────────────────────────────────────────
          CENTERED CORE PHILOSOPHY HEADER CONTENT
      ───────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-10 md:mb-12">
          
          {/* Mint Pill Badge (Centered) */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="theme-pill mb-5"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-emerald)] animate-pulse" />
            <span>OUR CORE PHILOSOPHY</span>
          </motion.div>

          {/* Bold Deep-Green Headline (Centered) */}
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-[var(--color-deep-green)] tracking-tight leading-[1.12] mb-6"
          >
            Technology That Moves{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#079568] via-[#0B875B] to-[#065F46]">
              Businesses Forward.
            </span>
          </motion.h2>

          {/* Slate-Gray Centered Body Text */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-3xl mx-auto font-normal mb-8"
          >
            We engineer dependable, enterprise-grade AI built to perform at scale. From autonomous multi-agent workflows to resilient cloud infrastructure, we deliver production systems your business can rely on.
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
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-xs sm:text-sm font-semibold text-[#063F30] shadow-xs hover:border-[#079568] hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="w-5 h-5 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#079568]" />
                </div>
                <span>{cap}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            THREE-COLUMN CLEAN WHITE CARD GRID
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
                className="theme-card group p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden cursor-pointer"
              >
                <div className="relative z-10">
                  {/* Top Row: Rounded Square Icon Box */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center shadow-xs transition-all duration-300 ${
                        card.isBrandLogo
                          ? "group-hover:border-[#079568] group-hover:scale-105"
                          : "text-[#079568] group-hover:bg-[#079568] group-hover:border-[#079568] group-hover:text-white group-hover:scale-105"
                      }`}
                    >
                      <Icon className="w-6 h-6 stroke-[1.85]" />
                    </div>
                  </div>

                  {/* Pill Tag */}
                  <div className="mb-4">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-gray-50 border border-gray-200 group-hover:border-[#079568] text-[11px] font-bold text-[#063F30] uppercase tracking-wider transition-colors duration-200">
                      {card.tag}
                    </span>
                  </div>

                  {/* Bold Dark-Green Card Title */}
                  <h3 className="text-xl font-heading font-extrabold text-[#063F30] tracking-tight mb-3 transition-colors">
                    {card.title}
                  </h3>

                  {/* Clean Body Copy */}
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Hairline Divider */}
                <div className="border-t border-gray-100 pt-4 mt-6 flex items-center justify-between text-xs relative z-10 transition-colors">
                  <div className="flex items-center gap-1.5 font-semibold text-[#063F30]">
                    <CheckCircle2 className="w-4 h-4 text-[#079568]" />
                    <span>Validated Architecture</span>
                  </div>
                  <span className="text-[11px] font-mono text-[var(--text-muted)] font-medium">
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
