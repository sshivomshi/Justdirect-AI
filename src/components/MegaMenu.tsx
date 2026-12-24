"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ArrowRight, X } from "lucide-react";
import { SERVICE_CATEGORIES, ServiceCategory, SubService } from "@/data/servicesData";
import { DynamicIcon } from "./DynamicIcon";

const DIVISION_META: Record<
  string,
  { image: string; badgeInactive: string; badgeActive: string; activeRow: string }
> = {
  "ai-consulting": {
    image: "/images/division-strategy.jpg",
    badgeInactive: "bg-amber-50 text-amber-600 border border-amber-200/80 group-hover:bg-amber-500 group-hover:text-white group-hover:border-amber-500",
    badgeActive: "bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-sm",
    activeRow: "bg-amber-50/70 border border-amber-300/70",
  },
  "ai-development": {
    image: "/images/division-ai.jpg",
    badgeInactive: "bg-red-50 text-[#C30A0F] border border-red-200/80 group-hover:bg-[#C30A0F] group-hover:text-white group-hover:border-[#C30A0F]",
    badgeActive: "bg-gradient-to-br from-[#C30A0F] to-rose-600 text-white shadow-sm",
    activeRow: "bg-[#FFF5F6] border border-[#C30A0F]/40",
  },
  "digital-product": {
    image: "/images/division-product.jpg",
    badgeInactive: "bg-indigo-50 text-indigo-600 border border-indigo-200/80 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600",
    badgeActive: "bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm",
    activeRow: "bg-indigo-50/70 border border-indigo-300/70",
  },
  "data-cloud-devops": {
    image: "/images/division-cloud.jpg",
    badgeInactive: "bg-sky-50 text-sky-600 border border-sky-200/80 group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600",
    badgeActive: "bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-sm",
    activeRow: "bg-sky-50/70 border border-sky-300/70",
  },
  "ai-managed-services": {
    image: "/images/division-ops.jpg",
    badgeInactive: "bg-emerald-50 text-emerald-600 border border-emerald-200/80 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600",
    badgeActive: "bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm",
    activeRow: "bg-emerald-50/70 border border-emerald-300/70",
  },
  "ai-marketing-growth": {
    image: "/images/division-marketing.jpg",
    badgeInactive: "bg-fuchsia-50 text-fuchsia-600 border border-fuchsia-200/80 group-hover:bg-fuchsia-600 group-hover:text-white group-hover:border-fuchsia-600",
    badgeActive: "bg-gradient-to-br from-fuchsia-600 to-rose-500 text-white shadow-sm",
    activeRow: "bg-fuchsia-50/70 border border-fuchsia-300/70",
  },
};

const SUBSERVICE_ICON_COLORS = [
  "bg-blue-50 text-blue-600 border border-blue-200/80 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600",
  "bg-violet-50 text-violet-600 border border-violet-200/80 group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-600",
  "bg-teal-50 text-teal-600 border border-teal-200/80 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600",
  "bg-rose-50 text-rose-600 border border-rose-200/80 group-hover:bg-rose-600 group-hover:text-white group-hover:border-rose-600",
  "bg-amber-50 text-amber-600 border border-amber-200/80 group-hover:bg-amber-500 group-hover:text-white group-hover:border-amber-500",
  "bg-emerald-50 text-emerald-600 border border-emerald-200/80 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600",
  "bg-indigo-50 text-indigo-600 border border-indigo-200/80 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600",
  "bg-cyan-50 text-cyan-600 border border-cyan-200/80 group-hover:bg-cyan-600 group-hover:text-white group-hover:border-cyan-600",
  "bg-fuchsia-50 text-fuchsia-600 border border-fuchsia-200/80 group-hover:bg-fuchsia-600 group-hover:text-white group-hover:border-fuchsia-600",
  "bg-orange-50 text-orange-600 border border-orange-200/80 group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500",
];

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
          {/* Top Bar */}
          <div className="relative bg-[#FAF7F7] px-6 py-3.5 border-b border-gray-200 flex items-center justify-between md:justify-end text-xs">
            <span className="md:absolute md:left-1/2 md:-translate-x-1/2 font-heading font-extrabold text-sm text-[#0B0F19] tracking-tight pointer-events-none">
              Enterprise Services Directory
            </span>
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
                const meta = DIVISION_META[category.id] || DIVISION_META["ai-development"];
                return (
                  <button
                    key={category.id}
                    onMouseEnter={() => setActiveCategoryId(category.id)}
                    onClick={() => setActiveCategoryId(category.id)}
                    className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 group relative ${
                      isActive
                        ? `${meta.activeRow} text-[#0B0F19] shadow-xs font-semibold`
                        : "hover:bg-white text-[#1F2937] hover:text-[#0B0F19] border border-transparent hover:border-gray-200"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105 ${
                        isActive ? meta.badgeActive : meta.badgeInactive
                      }`}
                    >
                      <DynamicIcon name={category.iconName} className="w-[18px] h-[18px]" strokeWidth={2.15} />
                    </div>
                    <div className="flex-1 min-w-0 pr-1">
                      <h4
                        className={`text-xs sm:text-sm font-bold truncate ${
                          isActive ? "text-[#0B0F19]" : "text-[#111827]"
                        }`}
                      >
                        {category.title}
                      </h4>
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
                {/* Header for Category with Colored Division Preview Image */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-200/80 gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative hidden sm:block w-24 h-16 rounded-xl overflow-hidden border border-gray-200/90 bg-gray-50 shadow-xs shrink-0">
                      <Image
                        src={(DIVISION_META[activeCategory.id] || DIVISION_META["ai-development"]).image}
                        alt={activeCategory.title}
                        fill
                        sizes="96px"
                        className="object-cover object-center"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-heading text-base font-extrabold text-[#0B0F19] tracking-tight mb-0.5 truncate">
                        {activeCategory.title}
                      </h3>
                      <p className="text-xs font-medium text-[#1F2937] line-clamp-2 max-w-lg leading-relaxed">
                        {activeCategory.fullDescription}
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex text-[11px] font-bold px-2.5 py-1 rounded-md bg-[#FFF5F6] text-[#C30A0F] border border-[#FECACA] shrink-0">
                    {activeCategory.subservices.length} Solutions
                  </span>
                </div>

                {/* Subservices Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeCategory.subservices.map((subservice, sIdx) => (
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
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105 ${
                          SUBSERVICE_ICON_COLORS[sIdx % SUBSERVICE_ICON_COLORS.length]
                        }`}
                      >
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
