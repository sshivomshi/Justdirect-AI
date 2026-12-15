"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Check, ArrowRight } from "lucide-react";
import { ENGAGEMENT_MODELS } from "@/data/engagementModels";
import { DynamicIcon } from "./DynamicIcon";
import { getClickableCardProps, scrollToSection } from "@/lib/cardInteraction";

export const EngagementModels: React.FC = () => {
  return (
    <section id="engagement" className="py-14 md:py-16 bg-transparent relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 md:mb-12">
          <div className="theme-pill">
            <Sparkles className="w-3.5 h-3.5 text-[var(--color-emerald)]" />
            <span>Collaboration Frameworks</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-forest tracking-tight">
            Flexible Ways to Work With Us.
          </h2>
          <p className="text-base sm:text-lg text-bodyText leading-relaxed">
            Choose the engagement structure that aligns with your organizational
            velocity, internal engineering capabilities, and project scope.
          </p>
        </div>

        {/* 3 Models Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {ENGAGEMENT_MODELS.map((model, idx) => {
            const isPopular = !!model.recommendedBadge;
            return (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileTap={{ scale: 0.99 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                {...getClickableCardProps(
                  () => scrollToSection("contact", '#contact input[type="text"]'),
                  `Discuss ${model.title}`
                )}
                className={`group relative rounded-[20px] p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40 ${
                  isPopular
                    ? "bg-white border-2 border-[#C30A0F] hover:border-[#0A0A0A] shadow-card hover:shadow-[0_22px_46px_-10px_rgba(195,10,15,0.22)] hover:-translate-y-1.5"
                    : "theme-card"
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#C30A0F] text-white text-[11px] font-bold tracking-wider uppercase shadow-sm">
                    {model.recommendedBadge}
                  </div>
                )}

                <div className="space-y-6">
                  {/* Top Icon & Title */}
                  <div className="space-y-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isPopular
                          ? "theme-icon-badge-active"
                          : "theme-icon-badge"
                      }`}
                    >
                      <DynamicIcon name={model.iconName} className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-heading font-extrabold text-[#111827]">
                        {model.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#C30A0F] mt-1">
                        {model.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-bodyText leading-relaxed">
                    {model.description}
                  </p>

                  {/* Best For Tag */}
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 text-xs text-bodyText">
                    <span className="font-bold text-[#111827]">Best suited for: </span>
                    <span>{model.bestFor}</span>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 pt-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#111827]">
                      What&apos;s Included
                    </div>
                    <ul className="space-y-2 text-xs text-bodyText">
                      {model.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#C30A0F] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-8 pt-6 border-t border-gray-100 relative z-10">
                  <div
                    className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                      isPopular
                        ? "theme-btn-red"
                        : "bg-gray-50 group-hover:bg-[#111827] text-[#111827] group-hover:text-white border border-gray-200 group-hover:border-[#0A0A0A]"
                    }`}
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
