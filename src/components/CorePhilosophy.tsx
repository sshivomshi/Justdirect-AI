"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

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
      image: "/images/philosophy-autonomous.jpg",
      metric: "Sub-10ms Inference",
    },
    {
      number: "02",
      tag: "RESILIENT SYSTEMS",
      title: "Mission-Critical Engineering",
      description:
        "AI is only as powerful as the infrastructure supporting it. We combine modern engineering practices with strict typing, clean architectures, resilient APIs, and zero-downtime fault tolerance.",
      image: "/images/philosophy-engineering.jpg",
      metric: "99.99% SLA Uptime",
    },
    {
      number: "03",
      tag: "FUTURE READY",
      title: "Scalable Transformation",
      description:
        "Modular, cloud-agnostic solutions designed to evolve seamlessly with enterprise requirements, ensuring horizontal scaling, multi-tenant governance, and lasting technological advantage.",
      image: "/images/philosophy-scalable.jpg",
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
          SPLIT EDITORIAL CORE PHILOSOPHY HEADER
      ───────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 md:mb-14">
          {/* Left Column: Badge, Headline & Summary */}
          <div className="lg:col-span-6 text-left">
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

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold tracking-tight leading-[1.12] mb-5"
            >
              <span className="text-[#111827] hover:text-[#C30A0F] transition-colors duration-200 cursor-default">
                Technology That Moves
              </span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C30A0F] via-[#DC2626] to-[#9E060A]">
                Businesses Forward.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed font-normal"
            >
              We engineer dependable, enterprise-grade AI built to perform at scale. From autonomous multi-agent workflows to resilient cloud infrastructure, we deliver production systems your business can rely on.
            </motion.p>
          </div>

          {/* Right Column: Balanced 2x2 Capability Grid */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
          >
            {capabilities.map((cap, i) => (
              <div
                key={i}
                className="group flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white border border-gray-200 text-xs sm:text-sm font-semibold text-[#111827] shadow-xs hover:border-[#0A0A0A] hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <div className="w-6 h-6 rounded-full bg-red-50 border border-red-200 group-hover:border-[#0A0A0A] flex items-center justify-center flex-shrink-0 transition-colors duration-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C30A0F]" />
                </div>
                <span className="text-[#111827] group-hover:text-[#C30A0F] transition-colors duration-200">
                  {cap}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            THREE-COLUMN CLEAN WHITE CARD GRID
        ───────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, idx) => {
            return (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12, ease: "easeOut" }}
                className="theme-card group p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden cursor-pointer"
              >
                <div className="relative z-10">
                  {/* Top Card Image */}
                  <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-gray-100 bg-white mb-5">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>

                  {/* Pill Tag */}
                  <div className="mb-4">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-red-50 border border-red-200/80 group-hover:border-[#0A0A0A] text-[11px] font-bold text-[#C30A0F] uppercase tracking-wider transition-colors duration-200">
                      {card.tag}
                    </span>
                  </div>

                  {/* Bold Card Title */}
                  <h3 className="text-xl font-heading font-extrabold text-[#111827] group-hover:text-[#C30A0F] hover:text-[#C30A0F] tracking-tight mb-3 transition-colors duration-200">
                    {card.title}
                  </h3>

                  {/* Clean Body Copy */}
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Hairline Divider */}
                <div className="border-t border-gray-100 pt-4 mt-6 flex items-center justify-between text-xs relative z-10 transition-colors">
                  <div className="flex items-center gap-1.5 font-semibold text-[#111827] group-hover:text-[#C30A0F] transition-colors duration-200">
                    <CheckCircle2 className="w-4 h-4 text-[#C30A0F]" />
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
