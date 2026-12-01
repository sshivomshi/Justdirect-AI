"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Check, ArrowRight } from "lucide-react";
import { TECH_CATEGORIES, TechCategory } from "@/data/techStackData";
import { DynamicIcon } from "./DynamicIcon";

export const TechEcosystem: React.FC = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");

  const categoriesToDisplay =
    selectedCategoryId === "all"
      ? TECH_CATEGORIES
      : TECH_CATEGORIES.filter((c) => c.id === selectedCategoryId);

  return (
    <section id="technologies" className="py-14 md:py-16 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paleMint text-darkEmerald text-xs font-bold tracking-wider uppercase border border-mint/60">
            <Sparkles className="w-3.5 h-3.5 text-primaryGreen" />
            <span>Enterprise Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-forest tracking-tight">
            Built With Modern Technology.
          </h2>
          <p className="text-base sm:text-lg text-bodyText leading-relaxed">
            We partner with and deploy best-of-breed open-source frameworks,
            frontier models, and cloud infrastructure engineered for production reliability.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setSelectedCategoryId("all")}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              selectedCategoryId === "all"
                ? "bg-darkEmerald text-white shadow-sm"
                : "bg-white/75 backdrop-blur-md text-bodyText hover:bg-white hover:text-forest border border-[#D8EDE2]"
            }`}
          >
            All Ecosystems
          </button>
          {TECH_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategoryId(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedCategoryId === cat.id
                  ? "bg-darkEmerald text-white shadow-sm"
                  : "bg-white/75 backdrop-blur-md text-bodyText hover:bg-white hover:text-forest border border-[#D8EDE2]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Stack Grids */}
        <div className="space-y-10">
          {categoriesToDisplay.map((cat) => (
            <div key={cat.id} className="space-y-4">
              <div className="flex items-center justify-between border-b border-mint/50 pb-2">
                <div className="flex items-center gap-2">
                  <DynamicIcon name={cat.iconName} className="w-4 h-4 text-primaryGreen" />
                  <h3 className="text-base font-heading font-bold text-forest">
                    {cat.name}
                  </h3>
                </div>
                <span className="text-xs text-bodyText-muted">
                  {cat.description}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {cat.items.map((item) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="p-4 rounded-xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-[#D8EDE2] hover:border-[#35B979] hover:shadow-card transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primaryGreen bg-paleMint px-2 py-0.5 rounded border border-mint/50">
                          {item.tag}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-forest">{item.name}</h4>
                      <p className="text-xs text-bodyText mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-3 pt-2 border-t border-softGrey-border text-[10px] text-bodyText-muted font-medium">
                      {item.category}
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
