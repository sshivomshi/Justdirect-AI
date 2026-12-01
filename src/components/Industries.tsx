"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle2, ChevronRight } from "lucide-react";
import { INDUSTRIES_DATA, IndustryItem } from "@/data/industriesData";
import { DynamicIcon } from "./DynamicIcon";

export const Industries: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>(INDUSTRIES_DATA[0].id);

  const activeIndustry =
    INDUSTRIES_DATA.find((ind) => ind.id === activeTab) || INDUSTRIES_DATA[0];

  return (
    <section id="industries" className="py-20 md:py-28 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paleMint text-darkEmerald text-xs font-bold tracking-wider uppercase border border-mint/60">
            <Sparkles className="w-3.5 h-3.5 text-primaryGreen" />
            <span>Vertical Domain Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-forest tracking-tight">
            Intelligence Across Every Industry.
          </h2>
          <p className="text-base sm:text-lg text-bodyText leading-relaxed">
            We adapt frontier artificial intelligence and enterprise engineering
            to the strict regulatory, operational, and data realities of diverse sectors.
          </p>
        </div>

        {/* Desktop Interactive Tabbed Showcase + Mobile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Vertical Industry Selector List */}
          <div className="lg:col-span-5 space-y-2 max-h-[580px] overflow-y-auto pr-2">
            {INDUSTRIES_DATA.map((ind) => {
              const isActive = ind.id === activeTab;
              return (
                <button
                  key={ind.id}
                  onClick={() => setActiveTab(ind.id)}
                  onMouseEnter={() => setActiveTab(ind.id)}
                  className={`w-full text-left p-3.5 rounded-xl transition-all flex items-center justify-between border ${
                    isActive
                      ? "bg-[#E6F6EE] text-[#0E3A26] border-[#35B979] shadow-sm font-semibold backdrop-blur-sm"
                      : "bg-white/60 hover:bg-white/90 text-bodyText hover:text-forest border-[#D8EDE2] backdrop-blur-sm"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-darkEmerald text-white"
                          : "bg-white text-bodyText border border-gray-200"
                      }`}
                    >
                      <DynamicIcon name={ind.iconName} className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-forest">
                        {ind.title}
                      </div>
                      <div className="text-[11px] text-bodyText line-clamp-1">
                        {ind.tagline}
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isActive
                        ? "text-primaryGreen translate-x-1"
                        : "text-gray-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Industry Deep-Dive Card */}
          <motion.div
            key={activeIndustry.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-7 bg-white/75 backdrop-blur-md rounded-2xl border border-[#D8EDE2] p-8 sm:p-10 shadow-card flex flex-col justify-between min-h-[500px]"
          >
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-white text-primaryGreen border border-mint shadow-sm flex items-center justify-center">
                    <DynamicIcon name={activeIndustry.iconName} className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-darkEmerald">
                      Industry Sector
                    </span>
                    <h3 className="text-2xl font-heading font-extrabold text-forest">
                      {activeIndustry.title}
                    </h3>
                  </div>
                </div>
                <div className="hidden sm:block text-right">
                  <span className="text-xs font-mono font-bold text-primaryGreen bg-white px-3 py-1 rounded-full border border-mint shadow-xs">
                    Enterprise Tested
                  </span>
                </div>
              </div>

              {/* Tagline & Description */}
              <div className="space-y-2">
                <div className="text-sm font-semibold text-darkEmerald">
                  {activeIndustry.tagline}
                </div>
                <p className="text-base text-bodyText leading-relaxed">
                  {activeIndustry.description}
                </p>
              </div>

              {/* Verified Metrics Highlight */}
              <div className="p-4 rounded-xl bg-white border border-mint/70 flex items-center gap-3 shadow-xs">
                <div className="w-8 h-8 rounded-full bg-paleMint flex items-center justify-center text-primaryGreen shrink-0 font-bold text-sm">
                  ✓
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-bodyText-muted">
                    Demonstrated Impact
                  </div>
                  <div className="text-sm font-bold text-forest">
                    {activeIndustry.metricsHighlight}
                  </div>
                </div>
              </div>

              {/* Example AI Applications */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-forest flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-primaryGreen" />
                  Example Production AI Applications
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeIndustry.aiApplications.map((app) => (
                    <div
                      key={app}
                      className="p-3 bg-white rounded-lg border border-softGrey-border flex items-start gap-2.5 text-xs text-bodyText"
                    >
                      <CheckCircle2 className="w-4 h-4 text-primaryGreen shrink-0 mt-0.5" />
                      <span className="font-medium text-forest">{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA Link */}
            <div className="mt-8 pt-6 border-t border-mint/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-bodyText-muted">
                Discuss custom regulatory and data-governance requirements.
              </span>
              <a
                href="#contact"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-darkEmerald text-white text-xs font-bold hover:bg-darkEmerald-hover transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Explore {activeIndustry.title} Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
