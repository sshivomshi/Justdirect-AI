"use client";

import React from "react";
import { motion } from "framer-motion";
import { Brain, MessageSquare, Cog, ArrowRight, Sparkles } from "lucide-react";

interface CapabilitiesSectionProps {
  onExploreService?: (serviceName: string) => void;
}

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  onExploreService,
}) => {
  const capabilities = [
    {
      id: "machine-learning",
      title: "Machine Learning",
      description:
        "Deep neural networks, custom predictive models, and statistical algorithms engineered for enterprise data intelligence.",
      icon: Brain,
      deliverables: ["Predictive Analytics", "Deep Neural Networks", "Custom Classifiers"],
      badge: "Core AI",
    },
    {
      id: "nlp",
      title: "Natural Language Processing",
      description:
        "Context-aware LLM agents, hybrid RAG knowledge graphs, semantic vector retrieval, and enterprise conversational assistants.",
      icon: MessageSquare,
      deliverables: ["Enterprise RAG", "Autonomous Agents", "Semantic Search"],
      badge: "Frontier LLM",
    },
    {
      id: "ai-automation",
      title: "AI Automation",
      description:
        "Autonomous multi-agent workflows, event-driven process orchestration, and cognitive automation connecting legacy APIs with modern AI.",
      icon: Cog,
      deliverables: ["Multi-Agent Swarms", "Event-Driven n8n", "Workflow Engineering"],
      badge: "Automation",
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paleMint/90 backdrop-blur-md text-darkEmerald text-xs font-bold tracking-wider uppercase border border-mint/70 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-primaryGreen" />
              <span>Foundation Pillars</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-forest tracking-tight">
              Our Capabilities
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-bodyText max-w-md">
            Architected to power the intelligent pulse of forward-thinking enterprises with zero-downtime reliability.
          </p>
        </div>

        {/* 3 Frosted Glass Cards Grid Matching the Reference Image */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.12 }}
                onClick={() => onExploreService?.(cap.title)}
                className="group relative p-6 sm:p-7 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/80 hover:border-primaryGreen/80 hover:bg-white/95 hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Top Header with Illuminated Icon & Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-paleMint/80 group-hover:bg-primaryGreen text-darkEmerald group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs border border-mint">
                      <Icon className="w-6 h-6 transition-transform group-hover:scale-110" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/80 text-darkEmerald border border-mint/70">
                      {cap.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-heading font-bold text-forest group-hover:text-primaryGreen transition-colors mb-2">
                    {cap.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-bodyText leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                {/* Footer Deliverable Pills */}
                <div className="mt-6 pt-4 border-t border-softGrey-border flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {cap.deliverables.slice(0, 2).map((d) => (
                      <span
                        key={d}
                        className="text-[10px] font-medium px-2 py-0.5 rounded bg-white/90 text-bodyText border border-gray-100"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                  <div className="w-7 h-7 rounded-full bg-white group-hover:bg-darkEmerald group-hover:text-white text-darkEmerald flex items-center justify-center border border-mint/80 transition-colors shadow-xs">
                    <ArrowRight className="w-3.5 h-3.5" />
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
