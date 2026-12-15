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
          {/* Crisp Solid-Surface Mega Menu Card */}
          <div className="bg-white rounded-3xl shadow-[0_24px_70px_rgba(17,24,39,0.16)] border border-gray-200 ring-1 ring-[#C30A0F]/10 overflow-hidden">
          {/* Top Bar with Category Highlights */}
          <div className="bg-[#FAF7F7] px-6 py-3 border-b border-gray-200 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5 text-[#0B0F19] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#C30A0F] animate-pulse" />
              <span>Enterprise Services Directory</span>
              <span className="text-[#374151] font-medium hidden sm:inline">
                • 6 Core Divisions &amp; 48 Scalable Offerings
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="#services-overview"
                onClick={onClose}
                className="text-[#0B0F19] hover:text-[#C30A0F] font-bold flex items-center gap-1 group transition-colors"
              >
                <span>View Full Matrix</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-[#374151] hover:text-[#0B0F19] hover:bg-gray-200/70 transition-colors"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Main 2-Column Mega Menu Grid */}
          <div className="grid grid-cols-12 min-h-[440px] bg-white">
            {/* LEFT COLUMN: 6 Service Divisions */}
            <div className="col-span-12 md:col-span-5 bg-[#FAF8F8] p-3.5 border-r border-gray-200 space-y-1 overflow-y-auto max-h-[540px]">
              <div className="px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#374151]">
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
                        ? "bg-[#FFF5F6] text-[#0B0F19] shadow-xs border border-[#C30A0F]/40 font-semibold"
                        : "hover:bg-white text-[#1F2937] hover:text-[#0B0F19] border border-transparent hover:border-gray-200"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                        isActive
                          ? "theme-icon-badge-active"
                          : "theme-icon-badge theme-icon-badge-hover"
                      }`}
                    >
                      <DynamicIcon name={category.iconName} className="w-[18px] h-[18px]" strokeWidth={2.15} />
                    </div>
                    <div className="flex-1 min-w-0 pr-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-mono font-extrabold text-[#C30A0F]">
                          {category.number}
                        </span>
                        <h4
                          className={`text-xs sm:text-sm font-bold truncate ${
                            isActive ? "text-[#0B0F19]" : "text-[#111827]"
                          }`}
                        >
                          {category.title}
                        </h4>
                      </div>
                      <p className="text-[11.5px] font-medium text-[#374151] line-clamp-1 mt-0.5">
                        {category.shortDescription}
                      </p>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 mt-2 transition-transform shrink-0 ${
                        isActive
                          ? "text-[#C30A0F] translate-x-1"
                          : "text-[#4B5563] group-hover:text-[#0B0F19]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* RIGHT COLUMN: Subservices under selected category */}
            <div className="col-span-12 md:col-span-7 p-6 bg-white flex flex-col justify-between overflow-y-auto max-h-[540px]">
              <div>
                {/* Header for Category */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-200/80 gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#C30A0F] mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{activeCategory.title}</span>
                    </div>
                    <p className="text-xs font-medium text-[#1F2937] line-clamp-2 max-w-lg leading-relaxed">
                      {activeCategory.fullDescription}
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex text-[11px] font-bold px-2.5 py-1 rounded-md bg-[#FFF5F6] text-[#C30A0F] border border-[#FECACA] shrink-0">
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
                      className="group p-2.5 rounded-xl border border-gray-200 bg-white hover:border-[#0A0A0A] hover:shadow-sm transition-all cursor-pointer flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-xl theme-icon-badge theme-icon-badge-hover flex items-center justify-center shrink-0 transition-all">
                        <DynamicIcon
                          name={subservice.iconName}
                          className="w-[18px] h-[18px]"
                          strokeWidth={2.15}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h5 className="text-[12.5px] font-bold text-[#0B0F19] group-hover:text-[#C30A0F] transition-colors truncate">
                            {subservice.title}
                          </h5>
                          <ArrowRight className="w-3 h-3 text-transparent group-hover:text-[#C30A0F] group-hover:translate-x-0.5 transition-all shrink-0" />
                        </div>
                        <p className="text-[11.5px] font-medium text-[#374151] leading-snug line-clamp-1 mt-0.5">
                          {subservice.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Discovery Strip */}
              <div className="mt-5 pt-3 border-t border-gray-200 flex items-center justify-between text-xs bg-[#FAF8F8] -mx-6 -mb-6 px-6 py-3">
                <span className="text-[#1F2937] font-medium text-[11.5px]">
                  Need dedicated AI engineering or custom architecture?
                </span>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="font-bold text-[#0B0F19] hover:text-[#C30A0F] underline flex items-center gap-1 text-[11.5px] transition-colors"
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
