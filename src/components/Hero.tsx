"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Activity } from "lucide-react";
import { HeroVideo } from "./HeroVideo";

export const Hero: React.FC = () => {
  return (
    <section className="theme-section relative pt-28 pb-10 md:pt-32 md:pb-12 overflow-hidden bg-transparent">
      {/* Background Tech Circuit Grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-8 min-h-[520px]">
          {/* LEFT COLUMN: 48% Width for Text and CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full lg:w-[48%] space-y-6 text-left"
          >
            {/* Small Introductory Badge */}
            <div className="theme-pill inline-flex items-center gap-2 px-3.5 py-1.5 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[var(--color-emerald)] animate-ping" />
              <span>INTELLIGENCE ENGINEERED, POSSIBILITIES UNLOCKED.</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-heading font-extrabold text-[var(--color-deep-green)] leading-[1.12] tracking-tight">
              Organic Growth. <br />
              <span className="text-[var(--color-emerald)]">Powered by Autonomous AI.</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed font-normal">
              Leveraging organic-meets-tech intelligence, Justdirect AI empowers
              enterprises to innovate, optimize, and scale through next-generation
              AI systems.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              {/* Primary: START A PROJECT → */}
              <a
                href="#contact"
                className="theme-btn-primary w-full sm:w-auto px-8 py-4 group active:scale-95"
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
            <div className="pt-6 border-t border-[var(--border-color)] flex items-center gap-6 text-xs text-[var(--text-secondary)] font-medium">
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

          {/* RIGHT COLUMN: 52% Width for Animated Hero Video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="w-full lg:w-[52%] flex items-center justify-center"
          >
            <HeroVideo />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
