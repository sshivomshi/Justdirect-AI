"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Activity } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="theme-section relative pt-32 pb-12 md:pt-36 md:pb-16 overflow-hidden bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6 text-center flex flex-col items-center"
        >
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-heading font-extrabold text-[var(--color-deep-green)] leading-[1.1] tracking-tight">
            Organic Growth. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#079568] via-[#0B875B] to-[#065F46]">
              Powered by Autonomous AI.
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed font-normal">
            Leveraging organic-meets-tech intelligence, Justdirect AI empowers
            enterprises to innovate, optimize, and scale through next-generation
            AI systems.
          </p>

          {/* CTA Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            {/* Primary: START A PROJECT → */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl font-bold text-sm text-white bg-red-600 hover:bg-red-700 shadow-sm hover:shadow-[0_10px_25px_-5px_rgba(220,38,38,0.35)] hover:-translate-y-0.5 transition-all duration-200 w-full sm:w-auto px-8 py-4 group active:scale-95"
            >
              <span>START A PROJECT</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Secondary: Explore Our Solutions */}
            <a
              href="#services-overview"
              className="theme-btn-secondary w-full sm:w-auto px-8 py-4 group active:scale-95"
            >
              <span>Explore Our Solutions</span>
            </a>
          </div>

          {/* Subtle Enterprise Trust Badges */}
          <div className="pt-6 border-t border-gray-200 flex flex-wrap items-center justify-center gap-6 text-xs text-[var(--text-secondary)] font-semibold">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[var(--color-emerald)]" />
              <span>Enterprise SLA Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[var(--color-emerald)]" />
              <span>Autonomous Multi-Agent Systems</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
