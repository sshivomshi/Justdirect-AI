"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";
import { DEVELOPMENT_PROCESS } from "@/data/processData";
import { PhaseStepIcon } from "./TechBrandIcon";
import { getClickableCardProps, scrollToSection } from "@/lib/cardInteraction";

const phaseSlideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir * 28,
    filter: "blur(3px)",
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -28,
    filter: "blur(3px)",
  }),
};

export const DevelopmentProcess: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const activeStep = DEVELOPMENT_PROCESS[activeStepIdx];

  const handleSelectStep = (nextIdx: number) => {
    if (nextIdx === activeStepIdx || nextIdx < 0 || nextIdx >= DEVELOPMENT_PROCESS.length) {
      return;
    }
    setDirection(nextIdx > activeStepIdx ? 1 : -1);
    setActiveStepIdx(nextIdx);
  };

  return (
    <section id="process" className="py-14 md:py-16 bg-transparent relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 md:mb-12">
          <div className="theme-pill">
            <Sparkles className="w-3.5 h-3.5 text-[var(--color-emerald)]" />
            <span>Structured Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-forest tracking-tight">
            From Business Challenge to Intelligent Solution.
          </h2>
          <p className="text-base sm:text-lg text-[#1F2937] font-medium leading-relaxed">
            Our 6-phase engineering lifecycle ensures strategic clarity,
            rigorous quality gates, and seamless production adoption.
          </p>
        </div>

        {/* Clean Desktop Horizontal Stepper — Locked to Card Width & Exact Node Centers */}
        <div className="relative max-w-4xl mx-auto mb-10 hidden md:block">
          {/* Base Rail between center of Phase 01 (8.333%) and Phase 06 (91.667%) */}
          <div
            className="absolute top-6 h-[3px] rounded-full bg-gray-200/90 -translate-y-1/2 z-0"
            style={{ left: "8.3333%", right: "8.3333%" }}
          />

          {/* Spring-Animated Active Progress Fill */}
          <div
            className="absolute top-6 h-[3px] -translate-y-1/2 z-0"
            style={{ left: "8.3333%", right: "8.3333%" }}
          >
            <motion.div
              className="h-full w-full rounded-full bg-gradient-to-r from-[#111827] via-[#C30A0F] to-[#C30A0F] origin-left"
              initial={false}
              animate={{
                scaleX: activeStepIdx / (DEVELOPMENT_PROCESS.length - 1),
              }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            />
          </div>

          <div className="grid grid-cols-6 relative z-10">
            {DEVELOPMENT_PROCESS.map((step, idx) => {
              const isActive = idx === activeStepIdx;
              const isPast = idx < activeStepIdx;

              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  className="flex flex-col items-center group focus:outline-none cursor-pointer"
                >
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    {isActive && (
                      <motion.span
                        layoutId="activePhaseHalo"
                        className="absolute -inset-1.5 rounded-full bg-[#C30A0F]/15"
                        transition={{ type: "spring", stiffness: 320, damping: 26 }}
                      />
                    )}
                    <motion.div
                      animate={{ scale: isActive ? 1.08 : 1 }}
                      whileHover={{ y: -2, scale: isActive ? 1.1 : 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 350, damping: 24 }}
                      className={`relative w-12 h-12 rounded-full flex items-center justify-center font-mono font-bold text-sm transition-colors duration-300 ring-4 ring-white ${
                        isActive
                          ? "bg-[#C30A0F] text-white shadow-[0_8px_20px_-4px_rgba(195,10,15,0.45)]"
                          : isPast
                          ? "bg-[#111827] text-white shadow-sm group-hover:bg-[#C30A0F]"
                          : "bg-white text-[#374151] border-2 border-gray-300 group-hover:border-[#111827] group-hover:text-[#111827]"
                      }`}
                    >
                      {idx + 1}
                    </motion.div>
                  </div>

                  <div className="mt-3 flex flex-col items-center gap-1.5">
                    <span
                      className={`text-xs transition-colors duration-200 ${
                        isActive
                          ? "font-bold text-[#0B0F19]"
                          : isPast
                          ? "font-semibold text-[#1F2937] group-hover:text-[#C30A0F]"
                          : "font-semibold text-[#374151] group-hover:text-[#0B0F19]"
                      }`}
                    >
                      {step.name}
                    </span>
                    <div className="h-0.5 flex items-center justify-center">
                      {isActive && (
                        <motion.span
                          layoutId="activePhaseUnderline"
                          className="w-6 h-0.5 rounded-full bg-[#C30A0F]"
                          transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Compact Phase Switcher Grid */}
        <div className="grid grid-cols-3 gap-2 mb-6 md:hidden max-w-4xl mx-auto">
          {DEVELOPMENT_PROCESS.map((step, idx) => {
            const isActive = idx === activeStepIdx;
            const isPast = idx < activeStepIdx;
            return (
              <button
                key={step.step}
                type="button"
                onClick={() => handleSelectStep(idx)}
                className={`px-3 py-2 rounded-xl text-left border transition-all duration-200 ${
                  isActive
                    ? "bg-[#C30A0F] text-white border-[#C30A0F] shadow-sm"
                    : isPast
                    ? "bg-[#111827] text-white border-[#111827]"
                    : "bg-white text-gray-600 border-gray-200 hover:border-[#111827]"
                }`}
              >
                <div className="text-[10px] font-mono opacity-80">{idx + 1}</div>
                <div className="text-xs font-bold truncate">{step.name}</div>
              </button>
            );
          })}
        </div>

        {/* Step Inspector Card */}
        <div className="rounded-[20px] border border-gray-200 hover:border-[#0A0A0A]/40 bg-white shadow-card transition-colors duration-300 max-w-4xl mx-auto overflow-hidden">
          {/* Sleek Top Progress Strip */}
          <div className="h-1 w-full bg-gray-100">
            <motion.div
              className="h-full bg-gradient-to-r from-[#111827] to-[#C30A0F]"
              initial={false}
              animate={{
                width: `${((activeStepIdx + 1) / DEVELOPMENT_PROCESS.length) * 100}%`,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            />
          </div>

          <div className="p-6 sm:p-10 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeStep.step}
                custom={direction}
                variants={phaseSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-100 pb-6 mb-6">
                  <div className="flex items-center gap-4">
                    <motion.div
                      initial={{ scale: 0.85, rotate: -6 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 20 }}
                      className="w-14 h-14 rounded-2xl theme-icon-badge flex items-center justify-center shrink-0"
                    >
                      <PhaseStepIcon step={activeStep.step} className="w-7 h-7" />
                    </motion.div>
                    <div>
                      <span className="text-xs font-mono font-extrabold text-[#C30A0F] tracking-wide">
                        PHASE {activeStepIdx + 1} OF {DEVELOPMENT_PROCESS.length}
                      </span>
                      <h3 className="text-2xl font-heading font-extrabold text-[#0B0F19]">
                        {activeStep.name}
                      </h3>
                    </div>
                  </div>
                  <div className="text-xs font-bold text-[#111827] bg-[#FFF5F6] px-3.5 py-1.5 rounded-lg border border-[#FECACA]">
                    {activeStep.tagline}
                  </div>
                </div>

                <div className="space-y-6">
                  <p className="text-base text-[#1F2937] font-medium leading-relaxed">
                    {activeStep.description}
                  </p>

                  <div className="bg-gray-50/70 p-5 rounded-xl border border-gray-200 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#111827]">
                      Key Phase Deliverables & Quality Gates
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {activeStep.deliverables.map((del, dIdx) => (
                        <motion.div
                          key={del}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          whileTap={{ scale: 0.985 }}
                          transition={{
                            duration: 0.24,
                            delay: 0.06 + dIdx * 0.05,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          {...getClickableCardProps(
                            () => scrollToSection("contact", '#contact input[type="text"]'),
                            `Inquire about ${del}`
                          )}
                          className="group p-3 bg-white rounded-lg border border-gray-200 hover:border-[#C30A0F]/45 hover:bg-[#FFF9FA] hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200 text-xs font-semibold text-[#111827] flex items-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C30A0F] group-hover:scale-110 transition-transform duration-200 shrink-0" />
                          <span>{del}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Clean Footer Navigation Controls */}
          <div className="px-6 sm:px-10 py-4 bg-gray-50/60 border-t border-gray-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleSelectStep(activeStepIdx - 1)}
              disabled={activeStepIdx === 0}
              className={`text-xs font-bold px-3.5 py-2 rounded-lg inline-flex items-center gap-1.5 transition-all duration-200 ${
                activeStepIdx === 0
                  ? "text-[#4B5563] bg-gray-100/80 border border-gray-200/80 opacity-65 cursor-not-allowed"
                  : "text-[#0B0F19] bg-white border border-gray-300 hover:border-[#111827] shadow-sm cursor-pointer"
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Phase</span>
            </button>

            <div className="hidden sm:flex items-center gap-1.5" aria-label="Phase indicator dots">
              {DEVELOPMENT_PROCESS.map((step, idx) => (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-label={`Go to phase ${idx + 1}: ${step.name}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeStepIdx
                      ? "w-6 bg-[#C30A0F]"
                      : idx < activeStepIdx
                      ? "w-2 bg-[#111827]/70 hover:bg-[#111827]"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleSelectStep(activeStepIdx + 1)}
              disabled={activeStepIdx === DEVELOPMENT_PROCESS.length - 1}
              className={`text-xs font-bold px-4 py-2 rounded-lg inline-flex items-center gap-1.5 transition-all duration-200 ${
                activeStepIdx === DEVELOPMENT_PROCESS.length - 1
                  ? "text-[#4B5563] bg-gray-100/80 border border-gray-200/80 opacity-65 cursor-not-allowed"
                  : "bg-[#C30A0F] text-white hover:bg-[#9E080C] shadow-sm cursor-pointer"
              }`}
            >
              <span>Next Phase</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
