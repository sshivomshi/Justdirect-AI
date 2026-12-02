"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ArrowRight, Sparkles, X } from "lucide-react";
import { SERVICE_CATEGORIES, ServiceCategory, SubService } from "@/data/servicesData";
import { DynamicIcon } from "./DynamicIcon";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSubservice?: (service: SubService, category: ServiceCategory) => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({
  isOpen,
  onClose,
  onSelectSubservice,
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    SERVICE_CATEGORIES[0].id
  );

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ||
    SERVICE_CATEGORIES[0];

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
          {/* Luxury Glassmorphic Mega Menu Card */}
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_24px_70px_rgba(16,61,43,0.16)] border border-white/80 ring-1 ring-mint/60 overflow-hidden">
          {/* Top Bar with Category Highlights */}
          <div className="bg-lightGreen/70 backdrop-blur-md px-6 py-3 border-b border-mint/40 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5 text-forest font-semibold">
              <span className="w-2 h-2 rounded-full bg-brightEmerald animate-pulse" />
              <span>Enterprise Services Directory</span>
              <span className="text-bodyText-muted font-normal hidden sm:inline">
                • 6 Core Divisions & 48 Scalable Offerings
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="#services-overview"
                onClick={onClose}
                className="text-darkEmerald hover:text-primaryGreen font-semibold flex items-center gap-1 group transition-colors"
              >
                <span>View Full Matrix</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-bodyText hover:text-forest hover:bg-white/60 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main 2-Column Mega Menu Grid */}
          <div className="grid grid-cols-12 min-h-[440px]">
            {/* LEFT COLUMN: 6 Service Divisions */}
            <div className="col-span-12 md:col-span-5 bg-softGrey/50 backdrop-blur-sm p-4 border-r border-softGrey-border space-y-1.5 overflow-y-auto max-h-[480px]">
              <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-forest/70">
                Main Service Divisions
              </div>
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = category.id === activeCategoryId;
                return (
                  <button
                    key={category.id}
                    onMouseEnter={() => setActiveCategoryId(category.id)}
                    onClick={() => setActiveCategoryId(category.id)}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 group relative ${
                      isActive
                        ? "bg-paleMint/90 text-forest shadow-xs border border-mint/90 font-medium"
                        : "hover:bg-white/80 text-bodyText hover:text-forest border border-transparent"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-darkEmerald text-white shadow-xs"
                          : "bg-white text-bodyText group-hover:bg-paleMint group-hover:text-primaryGreen border border-gray-200"
                      }`}
                    >
                      <DynamicIcon name={category.iconName} className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0 pr-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-mono font-bold text-primaryGreen">
                          {category.number}
                        </span>
                        <h4
                          className={`text-xs sm:text-sm font-semibold truncate ${
                            isActive ? "text-forest" : "text-gray-800"
                          }`}
                        >
                          {category.title}
                        </h4>
                      </div>
                      <p className="text-[11px] text-bodyText line-clamp-1 mt-0.5">
                        {category.shortDescription}
                      </p>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 mt-2 transition-transform shrink-0 ${
                        isActive
                          ? "text-primaryGreen translate-x-1"
                          : "text-gray-400 group-hover:text-gray-600"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* RIGHT COLUMN: Subservices under selected category */}
            <div className="col-span-12 md:col-span-7 p-6 bg-white/70 backdrop-blur-sm flex flex-col justify-between overflow-y-auto max-h-[480px]">
              <div>
                {/* Header for Category */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primaryGreen mb-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{activeCategory.title}</span>
                    </div>
                    <p className="text-xs text-bodyText line-clamp-2 max-w-lg">
                      {activeCategory.fullDescription}
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-paleMint text-forest border border-mint shrink-0">
                    {activeCategory.subservices.length} Solutions
                  </span>
                </div>

                {/* Subservices Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeCategory.subservices.map((subservice) => (
                    <div
                      key={subservice.id}
                      onClick={() => {
                        if (onSelectSubservice) {
                          onSelectSubservice(subservice, activeCategory);
                        }
                        onClose();
                      }}
                      className="group p-2.5 rounded-xl border border-gray-100/80 bg-white/60 hover:border-mint hover:bg-lightGreen/70 transition-all cursor-pointer flex items-start gap-2.5 shadow-xs"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#062E22] to-[#0B4D39] text-[#6EE7B7] border border-[#10B981]/30 group-hover:from-[#079568] group-hover:to-[#063F30] group-hover:text-white flex items-center justify-center shrink-0 transition-all shadow-xs">
                        <DynamicIcon
                          name={subservice.iconName}
                          className="w-4 h-4"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-bold text-forest group-hover:text-primaryGreen transition-colors truncate">
                            {subservice.title}
                          </h5>
                          <ArrowRight className="w-3 h-3 text-transparent group-hover:text-primaryGreen group-hover:translate-x-0.5 transition-all shrink-0" />
                        </div>
                        <p className="text-[11px] text-bodyText leading-snug line-clamp-1 mt-0.5">
                          {subservice.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Discovery Strip */}
              <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs bg-lightGreen/30 -mx-6 -mb-6 px-6 py-2.5">
                <span className="text-bodyText text-[11px]">
                  Need dedicated AI engineering or custom architecture?
                </span>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="font-bold text-darkEmerald hover:text-primaryGreen underline flex items-center gap-1 text-[11px]"
                >
                  Schedule Discovery Call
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
