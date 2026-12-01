"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { SubService, ServiceCategory } from "@/data/servicesData";
import { DynamicIcon } from "./DynamicIcon";

interface ServiceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: SubService | null;
  category: ServiceCategory | null;
  onSelectServiceForInquiry?: (serviceName: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  isOpen,
  onClose,
  service,
  category,
  onSelectServiceForInquiry,
}) => {
  if (!isOpen || !service || !category) return null;

  const handleInquire = () => {
    onClose();
    if (onSelectServiceForInquiry) {
      onSelectServiceForInquiry(service.title);
    }
    const contactElem = document.getElementById("contact");
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: "smooth" });
    }
  };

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

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-mint/60 overflow-hidden z-10 my-8"
        >
          {/* Header Bar */}
          <div className="bg-gradient-to-r from-paleMint to-lightGreen px-6 py-5 border-b border-mint/40 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-darkEmerald px-2.5 py-1 bg-white/80 rounded-md border border-mint/80">
                Division {category.number} • {category.title}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-bodyText hover:text-forest hover:bg-white/80 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-paleMint flex items-center justify-center text-primaryGreen shrink-0 border border-mint/60 shadow-sm">
                <DynamicIcon name={service.iconName} className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-2xl font-heading font-bold text-forest">
                  {service.title}
                </h3>
                <p className="text-bodyText mt-1 text-sm sm:text-base leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>

            {/* Tags */}
            {service.tags && (
              <div className="flex flex-wrap gap-2 pt-1">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold px-2.5 py-1 rounded-full bg-lightGreen text-darkEmerald border border-mint/50"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Capability Deliverables */}
            <div className="bg-softGrey p-5 rounded-xl border border-softGrey-border space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-forest flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brightEmerald" />
                What We Deliver
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-bodyText">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primaryGreen shrink-0" />
                  <span>Production-Grade Architecture</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primaryGreen shrink-0" />
                  <span>Enterprise Security & Data Isolation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primaryGreen shrink-0" />
                  <span>End-to-End API Integration</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primaryGreen shrink-0" />
                  <span>SLA-Backed Performance & Monitoring</span>
                </li>
              </ul>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-bodyText-muted">
                Need customized enterprise specifications?
              </span>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-gray-200 text-bodyText text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleInquire}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-darkEmerald hover:bg-darkEmerald-hover text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all hover:shadow"
                >
                  <span>Discuss This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
