"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ArrowRight, X } from "lucide-react";
import { TECH_CATEGORIES } from "@/data/techStackData";
import { DynamicIcon } from "./DynamicIcon";

interface TechMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TechMegaMenu: React.FC<TechMegaMenuProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    TECH_CATEGORIES[0].id
  );

  const activeCategory =
    TECH_CATEGORIES.find((cat) => cat.id === activeCategoryId) ||
    TECH_CATEGORIES[0];

  const totalTechCount = TECH_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-x-0 top-[76px] sm:top-[84px] z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.99 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="w-full max-w-5xl pointer-events-auto"
        >
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_24px_70px_rgba(10,10,10,0.16)] border border-gray-200 ring-1 ring-red-500/10 overflow-hidden">
            {/* Top Bar */}
            <div className="bg-gray-50/90 backdrop-blur-md px-6 py-3 border-b border-gray-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5 text-[#111827] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#C30A0F] animate-pulse" />
                <span>Enterprise Technology Stack</span>
                <span className="text-bodyText-muted font-normal hidden sm:inline">
                  • {TECH_CATEGORIES.length} Core Ecosystems &amp; {totalTechCount} Production Tools
                </span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="#contact"
                  onClick={onClose}
                  className="text-[#111827] hover:text-[#C30A0F] font-semibold flex items-center gap-1 group transition-colors"
                >
                  <span>Discuss Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1 rounded-full text-bodyText hover:text-[#111827] hover:bg-white transition-colors"
                  aria-label="Close technology menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main 2-Column Dropdown Grid */}
            <div className="grid grid-cols-12 min-h-[400px]">
              {/* LEFT COLUMN: 6 Tech Ecosystems */}
              <div className="col-span-12 md:col-span-5 bg-gray-50/70 p-4 border-r border-gray-200 space-y-1.5 overflow-y-auto max-h-[460px]">
                <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                  Technology Ecosystems
                </div>
                {TECH_CATEGORIES.map((category, idx) => {
                  const isActive = category.id === activeCategoryId;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onMouseEnter={() => setActiveCategoryId(category.id)}
                      onClick={() => setActiveCategoryId(category.id)}
                      className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 group relative ${
                        isActive
                          ? "bg-red-50/90 text-[#111827] shadow-xs border border-[#C30A0F]/40 font-medium"
                          : "hover:bg-white text-bodyText hover:text-[#111827] border border-transparent hover:border-[#0A0A0A]/20"
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? "bg-[#C30A0F] text-white shadow-xs"
                            : "bg-gradient-to-br from-[#141416] to-[#2B090C] text-[#F87171] border border-[#C30A0F]/35 group-hover:from-[#C30A0F] group-hover:to-[#9E060A] group-hover:text-white"
                        }`}
                      >
                        <DynamicIcon name={category.iconName} className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0 pr-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-mono font-bold text-[#C30A0F]">
                            0{idx + 1}
                          </span>
                          <h4
                            className={`text-xs sm:text-sm font-semibold truncate ${
                              isActive ? "text-[#111827]" : "text-gray-800"
                            }`}
                          >
                            {category.name}
                          </h4>
                        </div>
                        <p className="text-[11px] text-bodyText line-clamp-1 mt-0.5">
                          {category.description}
                        </p>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 mt-2 transition-transform shrink-0 ${
                          isActive
                            ? "text-[#C30A0F] translate-x-1"
                            : "text-gray-400 group-hover:text-[#111827]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* RIGHT COLUMN: Technologies under selected ecosystem */}
              <div className="col-span-12 md:col-span-7 p-6 bg-white flex flex-col justify-between overflow-y-auto max-h-[460px]">
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C30A0F] mb-0.5">
                        <DynamicIcon name={activeCategory.iconName} className="w-4 h-4" />
                        <span>{activeCategory.name}</span>
                      </div>
                      <p className="text-xs text-bodyText line-clamp-2 max-w-lg">
                        {activeCategory.description}
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-red-50 text-[#C30A0F] border border-red-200 shrink-0">
                      {activeCategory.items.length} Tools
                    </span>
                  </div>

                  {/* Tech Stack Items Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeCategory.items.map((item) => (
                      <div
                        key={item.name}
                        className="group p-2.5 rounded-xl border border-gray-200 bg-white hover:border-[#0A0A0A] hover:shadow-sm transition-all flex items-start gap-2.5"
                      >
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#141416] to-[#2B090C] text-[#F87171] border border-[#C30A0F]/35 group-hover:from-[#C30A0F] group-hover:to-[#9E060A] group-hover:text-white flex items-center justify-center shrink-0 transition-all shadow-xs mt-0.5">
                          <DynamicIcon name={item.iconName} className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between gap-1">
                          <div className="flex items-center justify-between gap-1.5">
                            <h5 className="text-[13px] font-extrabold text-[#111827] group-hover:text-[#C30A0F] transition-colors whitespace-nowrap">
                              {item.name}
                            </h5>
                            <span className="text-[8.5px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-red-50 text-[#C30A0F] border border-red-200/80 group-hover:border-[#0A0A0A] shrink-0 transition-colors">
                              {item.tag}
                            </span>
                          </div>
                          <p className="text-[11px] text-bodyText leading-snug line-clamp-2">
                            {item.description}
                          </p>
                          <div className="text-[10px] font-mono text-gray-500">
                            {item.category}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Strip */}
                <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs bg-gray-50 -mx-6 -mb-6 px-6 py-2.5">
                  <span className="text-bodyText text-[11px]">
                    Looking for a custom model, pipeline, or cloud stack?
                  </span>
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="font-bold text-[#111827] hover:text-[#C30A0F] underline flex items-center gap-1 text-[11px] transition-colors"
                  >
                    Schedule Stack Review
                    <ChevronRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
