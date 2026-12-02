"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { ServiceCategory, SubService } from "@/data/servicesData";
import { DynamicIcon } from "./DynamicIcon";

interface CategoryDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: ServiceCategory | null;
  onSelectSubservice: (sub: SubService, cat: ServiceCategory) => void;
}

export const CategoryDetailModal: React.FC<CategoryDetailModalProps> = ({
  isOpen,
  onClose,
  category,
  onSelectSubservice,
}) => {
  if (!isOpen || !category) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-forest/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-mint/70 overflow-hidden z-10 my-8 flex flex-col max-h-[88vh]"
        >
          {/* Header */}
          <div className="bg-white px-6 sm:px-8 py-5 border-b border-gray-200 flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-gradient-to-br from-[#062E22] to-[#0B4D39] text-emerald-300 border border-emerald-500/30">
                  Division {category.number}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-primaryGreen">
                  Enterprise Solutions
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-forest">
                {category.title}
              </h3>
              <p className="text-sm text-bodyText max-w-2xl leading-relaxed">
                {category.fullDescription}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-bodyText hover:text-forest hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Subservices Grid */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-forest/70 flex items-center justify-between">
              <span>All {category.subservices.length} Specialized Subservices</span>
              <span className="text-primaryGreen font-normal">
                Click any offering for specifications
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {category.subservices.map((subservice) => (
                <div
                  key={subservice.id}
                  onClick={() => {
                    onSelectSubservice(subservice, category);
                    onClose();
                  }}
                  className="group p-4 rounded-xl bg-white border border-gray-200/80 hover:border-[#079568]/60 hover:shadow-[0_10px_28px_-8px_rgba(6,63,48,0.12)] transition-all duration-200 cursor-pointer flex items-start gap-3.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#062E22] via-[#073D2D] to-[#0B4D39] text-[#6EE7B7] border border-[#10B981]/35 shadow-[0_6px_14px_-4px_rgba(6,63,48,0.32),inset_0_1px_0_rgba(255,255,255,0.18)] group-hover:from-[#079568] group-hover:to-[#063F30] group-hover:text-white group-hover:scale-105 flex items-center justify-center shrink-0 transition-all duration-300">
                    <DynamicIcon name={subservice.iconName} className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-forest group-hover:text-primaryGreen transition-colors line-clamp-1">
                        {subservice.title}
                      </h4>
                      <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-primaryGreen group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-xs text-bodyText leading-relaxed mt-1">
                      {subservice.description}
                    </p>
                    {subservice.tags && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {subservice.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-medium px-2 py-0.5 rounded bg-gray-50 text-bodyText border border-gray-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Action */}
          <div className="px-6 sm:px-8 py-4 bg-gray-50/80 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-bodyText">
              Custom enterprise engagements include full architecture blueprints and SLA support.
            </span>
            <a
              href="#contact"
              onClick={onClose}
              className="theme-btn-red px-5 py-2.5 text-xs shrink-0"
            >
              <span>Schedule Technical Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
