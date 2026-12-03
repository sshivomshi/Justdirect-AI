"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Activity, ChevronDown } from "lucide-react";

export const Hero: React.FC = () => {
  const handleScrollToPhilosophy = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("philosophy");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="theme-section relative pt-32 pb-8 md:pt-36 md:pb-12 overflow-hidden bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6 text-center flex flex-col items-center"
        >
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-heading font-extrabold text-[#111827] leading-[1.1] tracking-tight">
            Organic Growth. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C30A0F] via-[#DC2626] to-[#9E060A]">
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
              className="theme-btn-red w-full sm:w-auto px-8 py-4 text-sm group"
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
              <ShieldCheck className="w-4 h-4 text-[#C30A0F]" />
              <span>Enterprise SLA Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#C30A0F]" />
              <span>Autonomous Multi-Agent Systems</span>
            </div>
          </div>

          {/* Smooth Scroll-Down Slide Cue to Philosophy */}
          <div className="pt-4">
            <a
              href="#philosophy"
              onClick={handleScrollToPhilosophy}
              className="group inline-flex flex-col items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-gray-500 hover:text-[#C30A0F] transition-colors"
              aria-label="Scroll to Technology That Moves Businesses Forward"
            >
              <span className="w-5 h-8 rounded-full border border-gray-300 group-hover:border-[#0A0A0A] flex justify-center pt-1.5 bg-white transition-colors">
                <motion.span
                  animate={{ y: [0, 10, 0], opacity: [1, 0.35, 1] }}
                  transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
                  className="w-1.5 h-2 rounded-full bg-[#C30A0F]"
                />
              </span>
              <span className="flex items-center gap-1">
                <span>Scroll to Explore</span>
                <motion.span
                  animate={{ y: [0, 2.5, 0] }}
                  transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-flex"
                >
                  <ChevronDown className="w-3.5 h-3.5 text-[#C30A0F]" />
                </motion.span>
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
