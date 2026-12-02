"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { TECH_CATEGORIES } from "@/data/techStackData";
import { DynamicIcon } from "./DynamicIcon";

const TAB_LABELS: Record<string, string> = {
  "ai-llms": "AI & LLMs",
  automation: "Automation",
  "machine-learning": "ML & Data Science",
  "frontend-backend": "Full-Stack",
  "data-databases": "Data & Vector DBs",
  "cloud-devops": "Cloud & DevOps",
};

const getGridColsClass = (count: number) => {
  if (count === 3) return "grid-cols-1 sm:grid-cols-3";
  if (count === 4) return "grid-cols-2 sm:grid-cols-4";
  return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";
};

export const TechEcosystem: React.FC = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    TECH_CATEGORIES[0].id
  );

  const totalCount = TECH_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  const categoriesToDisplay =
    selectedCategoryId === "all"
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((c) => c.id === selectedCategoryId);

  return (
    <section id="technologies" className="py-10 md:py-12 bg-transparent relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-7 md:mb-8">
          <div className="theme-pill">
            <Sparkles className="w-3.5 h-3.5 text-[var(--color-emerald)]" />
            <span>Enterprise Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#111827] tracking-tight">
            Built With Modern Technology.
          </h2>
          <p className="text-sm sm:text-base text-bodyText leading-relaxed max-w-2xl mx-auto">
            Best-of-breed open-source frameworks, frontier models, and cloud infrastructure engineered for production reliability.
          </p>
        </div>

        {/* Single-Row Centered Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-7">
          {TECH_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategoryId(cat.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategoryId === cat.id
                  ? "bg-[#C30A0F] text-white shadow-sm"
                  : "bg-white text-[#111827] hover:text-[#C30A0F] border border-gray-200 hover:border-[#0A0A0A]"
              }`}
            >
              {TAB_LABELS[cat.id] ?? cat.name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setSelectedCategoryId("all")}
            className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategoryId === "all"
                ? "bg-[#C30A0F] text-white shadow-sm"
                : "bg-white text-[#111827] hover:text-[#C30A0F] border border-gray-200 hover:border-[#0A0A0A]"
            }`}
          >
            All ({totalCount})
          </button>
        </div>

        {/* Compact Aligned Stack Grids */}
        <div className="space-y-6">
          {categoriesToDisplay.map((cat) => (
            <div key={cat.id} className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-gray-200 pb-2">
                <div className="flex items-center gap-2">
                  <DynamicIcon name={cat.iconName} className="w-4 h-4 text-[#C30A0F]" />
                  <h3 className="text-sm font-heading font-bold text-[#111827]">
                    {cat.name}
                  </h3>
                </div>
                <span className="text-xs text-bodyText-muted">
                  {cat.items.length} Core Technologies
                </span>
              </div>

              <div className={`grid ${getGridColsClass(cat.items.length)} gap-3`}>
                {cat.items.map((item) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="theme-card group p-3.5 flex flex-col justify-between gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#C30A0F] bg-red-50 px-2 py-0.5 rounded border border-red-200/80 group-hover:border-[#0A0A0A] transition-colors">
                        {item.tag}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-sm font-heading font-extrabold text-[#111827] group-hover:text-[#C30A0F] transition-colors">
                        {item.name}
                      </h4>
                      <div className="text-[11px] text-bodyText-muted font-medium mt-0.5">
                        {item.category}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
