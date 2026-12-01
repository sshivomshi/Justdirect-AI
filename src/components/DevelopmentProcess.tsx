"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { DEVELOPMENT_PROCESS, ProcessStep } from "@/data/processData";
import { DynamicIcon } from "./DynamicIcon";

export const DevelopmentProcess: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const activeStep = DEVELOPMENT_PROCESS[activeStepIdx];

  return (
    <section id="process" className="py-14 md:py-16 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paleMint text-darkEmerald text-xs font-bold tracking-wider uppercase border border-mint/60">
            <Sparkles className="w-3.5 h-3.5 text-primaryGreen" />
            <span>Structured Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-forest tracking-tight">
            From Business Challenge to Intelligent Solution.
          </h2>
          <p className="text-base sm:text-lg text-bodyText leading-relaxed">
            Our 6-phase engineering lifecycle ensures strategic clarity,
            rigorous quality gates, and seamless production adoption.
          </p>
        </div>

        {/* Horizontal Timeline Bar */}
        <div className="relative mb-12 hidden md:block">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-4 right-4 h-1 bg-mint/50 -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-4 h-1 bg-primaryGreen -translate-y-1/2 z-0 transition-all duration-500"
            style={{
              width: `${(activeStepIdx / (DEVELOPMENT_PROCESS.length - 1)) * 95}%`,
            }}
          />

          <div className="grid grid-cols-6 relative z-10">
            {DEVELOPMENT_PROCESS.map((step, idx) => {
              const isActive = idx === activeStepIdx;
              const isPast = idx < activeStepIdx;
              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStepIdx(idx)}
                  className="flex flex-col items-center group focus:outline-none"
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-mono font-bold text-sm transition-all duration-300 ${
                      isActive
                        ? "bg-darkEmerald text-white ring-4 ring-mint shadow-md scale-110"
                        : isPast
                        ? "bg-primaryGreen text-white"
                        : "bg-white text-bodyText border-2 border-mint hover:border-primaryGreen"
                    }`}
                  >
                    {step.step}
                  </div>
                  <span
                    className={`mt-3 text-xs font-bold transition-colors ${
                      isActive ? "text-forest" : "text-bodyText-muted group-hover:text-forest"
                    }`}
                  >
                    {step.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Inspector Card */}
        <motion.div
          key={activeStep.step}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white/75 backdrop-blur-md rounded-2xl border border-[#D8EDE2] p-8 sm:p-10 shadow-card max-w-4xl mx-auto"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-mint/60 pb-6 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white text-darkEmerald border border-mint shadow-sm flex items-center justify-center">
                <DynamicIcon name={activeStep.iconName} className="w-7 h-7 text-primaryGreen" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-primaryGreen">
                  PHASE {activeStep.step} OF 06
                </span>
                <h3 className="text-2xl font-heading font-extrabold text-forest">
                  {activeStep.name}
                </h3>
              </div>
            </div>
            <div className="text-xs font-semibold text-darkEmerald bg-white px-3 py-1.5 rounded-lg border border-mint/80">
              {activeStep.tagline}
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-base text-bodyText leading-relaxed">
              {activeStep.description}
            </p>

            <div className="bg-white/80 backdrop-blur-sm p-5 rounded-xl border border-[#D8EDE2] space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-forest">
                Key Phase Deliverables & Quality Gates
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeStep.deliverables.map((del) => (
                  <div
                    key={del}
                    className="p-3 bg-lightGreen/40 rounded-lg border border-mint/40 text-xs font-semibold text-forest flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-primaryGreen shrink-0" />
                    <span>{del}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-mint/60 flex items-center justify-between">
            <button
              onClick={() => setActiveStepIdx((prev) => Math.max(0, prev - 1))}
              disabled={activeStepIdx === 0}
              className={`text-xs font-bold px-4 py-2 rounded-lg transition-colors ${
                activeStepIdx === 0
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-forest hover:bg-paleMint"
              }`}
            >
              ← Previous Phase
            </button>

            <div className="text-xs font-mono text-bodyText-muted">
              Step {activeStepIdx + 1} / {DEVELOPMENT_PROCESS.length}
            </div>

            <button
              onClick={() =>
                setActiveStepIdx((prev) =>
                  Math.min(DEVELOPMENT_PROCESS.length - 1, prev + 1)
                )
              }
              disabled={activeStepIdx === DEVELOPMENT_PROCESS.length - 1}
              className={`text-xs font-bold px-4 py-2 rounded-lg transition-colors ${
                activeStepIdx === DEVELOPMENT_PROCESS.length - 1
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-darkEmerald hover:bg-paleMint font-bold"
              }`}
            >
              Next Phase →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
