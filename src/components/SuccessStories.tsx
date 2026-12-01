"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, X, CheckCircle2, Cpu, ExternalLink } from "lucide-react";
import { CASE_STUDIES_DATA, CaseStudy } from "@/data/caseStudiesData";

export const SuccessStories: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalStudy, setActiveModalStudy] = useState<CaseStudy | null>(null);

  const categories = [
    "All",
    "AI Agent Systems",
    "Computer Vision",
    "Generative AI",
    "AI Automation",
    "Machine Learning",
    "SaaS Applications",
  ];

  const filteredStudies =
    selectedCategory === "All"
      ? CASE_STUDIES_DATA
      : CASE_STUDIES_DATA.filter((cs) => cs.category === selectedCategory);

  return (
    <section id="case-studies" className="py-20 md:py-28 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paleMint text-darkEmerald text-xs font-bold tracking-wider uppercase border border-mint/60">
            <Sparkles className="w-3.5 h-3.5 text-primaryGreen" />
            <span>Demonstrated Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-forest tracking-tight">
            Engineering Ideas Into Real-World Impact.
          </h2>
          <p className="text-base sm:text-lg text-bodyText leading-relaxed">
            Examine how our engineered systems drive measurable operational
            efficiency, latency reduction, and reliable business outcomes.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-darkEmerald text-white shadow-sm"
                  : "bg-white/75 backdrop-blur-md text-bodyText hover:bg-white hover:text-forest border border-[#D8EDE2]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudies.map((cs, idx) => (
            <motion.div
              key={cs.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group bg-white/75 hover:bg-white/95 backdrop-blur-md rounded-2xl border border-[#D8EDE2] hover:border-[#35B979] hover:shadow-card-hover transition-all duration-300 p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Meta Header */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-darkEmerald bg-paleMint px-2.5 py-0.5 rounded border border-mint">
                    {cs.category}
                  </span>
                  <span className="text-xs text-bodyText-muted font-medium">
                    {cs.industry}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-lg font-heading font-bold text-forest group-hover:text-primaryGreen transition-colors">
                  {cs.projectName}
                </h3>

                {/* Summary */}
                <p className="text-xs text-bodyText leading-relaxed line-clamp-3">
                  {cs.summary}
                </p>

                {/* Measurable Outcomes Metrics Grid */}
                <div className="grid grid-cols-3 gap-2 py-2 border-y border-softGrey-border">
                  {cs.measurableOutcomes.map((mo) => (
                    <div key={mo.label} className="text-center p-1.5 bg-lightGreen/50 rounded">
                      <div className="text-sm font-extrabold text-forest font-heading">
                        {mo.metric}
                      </div>
                      <div className="text-[9px] text-bodyText-muted font-medium line-clamp-1">
                        {mo.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1">
                  {cs.technologiesUsed.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-medium px-2 py-0.5 rounded bg-softGrey text-bodyText border border-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                  {cs.technologiesUsed.length > 4 && (
                    <span className="text-[10px] font-medium px-1.5 py-0.5 text-bodyText-muted">
                      +{cs.technologiesUsed.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              {/* View Case Study CTA */}
              <div className="mt-6 pt-4 border-t border-softGrey-border">
                <button
                  type="button"
                  onClick={() => setActiveModalStudy(cs)}
                  className="w-full py-2.5 rounded-xl bg-lightGreen text-darkEmerald group-hover:bg-darkEmerald group-hover:text-white text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <span>View Case Study Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeModalStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalStudy(null)}
              className="fixed inset-0 bg-forest/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-mint overflow-hidden z-10 my-8 max-h-[85vh] flex flex-col"
            >
              <div className="bg-gradient-to-r from-paleMint to-lightGreen px-6 py-5 border-b border-mint flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono font-bold text-darkEmerald uppercase">
                    {activeModalStudy.category} • {activeModalStudy.industry}
                  </span>
                  <h3 className="text-2xl font-heading font-extrabold text-forest mt-1">
                    {activeModalStudy.projectName}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModalStudy(null)}
                  className="p-1.5 rounded-full text-bodyText hover:text-forest hover:bg-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                {/* Challenge */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest">
                    The Business Challenge
                  </h4>
                  <p className="text-sm text-bodyText leading-relaxed bg-softGrey p-4 rounded-xl border border-softGrey-border">
                    {activeModalStudy.businessChallenge}
                  </p>
                </div>

                {/* Solution */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primaryGreen">
                    The Engineered Solution
                  </h4>
                  <p className="text-sm text-bodyText leading-relaxed bg-lightGreen/50 p-4 rounded-xl border border-mint/60">
                    {activeModalStudy.solutionDeveloped}
                  </p>
                </div>

                {/* Architecture Highlights */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest flex items-center gap-1.5">
                    <Cpu className="w-4 h-4 text-primaryGreen" />
                    Key Architecture Highlights
                  </h4>
                  <div className="space-y-2">
                    {activeModalStudy.architectureHighlights.map((arch) => (
                      <div
                        key={arch}
                        className="flex items-start gap-2.5 text-xs text-bodyText bg-white p-3 rounded-lg border border-gray-100"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primaryGreen shrink-0 mt-0.5" />
                        <span>{arch}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verified Metrics */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest">
                    Verified Outcomes
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    {activeModalStudy.measurableOutcomes.map((mo) => (
                      <div
                        key={mo.label}
                        className="p-4 bg-paleMint/60 rounded-xl border border-mint text-center"
                      >
                        <div className="text-2xl font-extrabold text-forest font-heading">
                          {mo.metric}
                        </div>
                        <div className="text-xs text-bodyText mt-1 font-medium">
                          {mo.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest">
                    Technologies Deployed
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalStudy.technologiesUsed.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-medium px-3 py-1 rounded-md bg-softGrey text-forest border border-softGrey-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-softGrey border-t border-softGrey-border flex items-center justify-between">
                <span className="text-xs text-bodyText-muted">
                  Ready to deploy a similar architecture for your organization?
                </span>
                <a
                  href="#contact"
                  onClick={() => setActiveModalStudy(null)}
                  className="px-5 py-2 rounded-lg bg-darkEmerald text-white text-xs font-bold hover:bg-darkEmerald-hover"
                >
                  Schedule Solution Walkthrough
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
