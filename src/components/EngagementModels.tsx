"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Check, ArrowRight } from "lucide-react";
import { ENGAGEMENT_MODELS } from "@/data/engagementModels";
import { DynamicIcon } from "./DynamicIcon";

export const EngagementModels: React.FC = () => {
  return (
    <section className="py-14 md:py-16 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paleMint text-darkEmerald text-xs font-bold tracking-wider uppercase border border-mint/60">
            <Sparkles className="w-3.5 h-3.5 text-primaryGreen" />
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
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className={`relative rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 backdrop-blur-md ${
                  isPopular
                    ? "bg-[#E6F6EE]/85 border-2 border-primaryGreen shadow-card-hover ring-1 ring-primaryGreen/20"
                    : "bg-white/75 hover:bg-white/95 border border-[#D8EDE2] hover:border-[#35B979] hover:shadow-card"
                }`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-darkEmerald text-white text-[11px] font-bold tracking-wider uppercase shadow-sm">
                    {model.recommendedBadge}
                  </div>
                )}

                <div className="space-y-6">
                  {/* Top Icon & Title */}
                  <div className="space-y-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        isPopular
                          ? "bg-darkEmerald text-white"
                          : "bg-paleMint text-darkEmerald border border-mint"
                      }`}
                    >
                      <DynamicIcon name={model.iconName} className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-heading font-extrabold text-forest">
                        {model.title}
                      </h3>
                      <p className="text-xs font-semibold text-darkEmerald mt-1">
                        {model.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-bodyText leading-relaxed">
                    {model.description}
                  </p>

                  {/* Best For Tag */}
                  <div className="p-3 bg-white rounded-xl border border-softGrey-border text-xs text-bodyText">
                    <span className="font-bold text-forest">Best suited for: </span>
                    <span>{model.bestFor}</span>
                  </div>

                  {/* Features List */}
                  <div className="space-y-2.5 pt-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-forest">
                      What&apos;s Included
                    </div>
                    <ul className="space-y-2 text-xs text-bodyText">
                      {model.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-primaryGreen shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-8 pt-6 border-t border-softGrey-border">
                  <a
                    href="#contact"
                    className={`w-full py-3.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                      isPopular
                        ? "bg-darkEmerald hover:bg-darkEmerald-hover text-white shadow-sm"
                        : "bg-paleMint hover:bg-primaryGreen text-forest hover:text-white border border-mint"
                    }`}
                  >
                    <span>Discuss Your Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
