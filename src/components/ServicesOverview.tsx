"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Check, ChevronRight } from "lucide-react";
import { SERVICE_CATEGORIES, ServiceCategory, SubService } from "@/data/servicesData";
import { DynamicIcon } from "./DynamicIcon";

interface ServicesOverviewProps {
  onSelectCategoryModal: (cat: ServiceCategory) => void;
  onSelectSubservice: (sub: SubService, cat: ServiceCategory) => void;
}

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({
  onSelectCategoryModal,
  onSelectSubservice,
}) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Custom technical visuals for each of the 6 divisions
  const renderVisual = (type: ServiceCategory["illustrationType"]) => {
    switch (type) {
      case "strategy":
        // AI Strategy Blueprint & Architecture Visual
        return (
          <div className="w-full h-36 bg-gradient-to-br from-paleMint to-lightGreen rounded-xl p-3 flex flex-col justify-between border border-mint/50 relative overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-darkEmerald">
              <span className="flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-brightEmerald" />
                TRANSFORMATION_ROADMAP.v2
              </span>
              <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-mint">
                STRATEGY PHASE
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5 my-auto">
              <div className="p-1.5 bg-white rounded border border-mint/60 text-center">
                <div className="text-[9px] font-bold text-forest">Audit</div>
                <div className="w-full bg-paleMint h-1 rounded mt-1 overflow-hidden">
                  <div className="bg-primaryGreen h-full w-full" />
                </div>
              </div>
              <div className="p-1.5 bg-white rounded border border-mint/60 text-center">
                <div className="text-[9px] font-bold text-forest">Feasibility</div>
                <div className="w-full bg-paleMint h-1 rounded mt-1 overflow-hidden">
                  <div className="bg-primaryGreen h-full w-4/5" />
                </div>
              </div>
              <div className="p-1.5 bg-white rounded border border-mint/60 text-center">
                <div className="text-[9px] font-bold text-forest">Blueprint</div>
                <div className="w-full bg-paleMint h-1 rounded mt-1 overflow-hidden">
                  <div className="bg-primaryGreen h-full w-3/5" />
                </div>
              </div>
              <div className="p-1.5 bg-white rounded border border-mint/60 text-center">
                <div className="text-[9px] font-bold text-forest">Rollout</div>
                <div className="w-full bg-paleMint h-1 rounded mt-1 overflow-hidden">
                  <div className="bg-brightEmerald h-full w-2/5" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-bodyText">
              <span>Enterprise ROI Target: 4.2x</span>
              <span className="font-semibold text-primaryGreen">Governance: Active</span>
            </div>
          </div>
        );

      case "robotics":
        // Intelligent Robotic Brain & Neural Network
        return (
          <div className="w-full h-36 bg-gradient-to-br from-paleMint to-lightGreen rounded-xl p-3 flex flex-col justify-between border border-mint/50 relative overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-darkEmerald">
              <span className="flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-brightEmerald animate-ping" />
                MULTI_AGENT_SWARM.io
              </span>
              <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-mint">
                STATEFUL GRAPH
              </span>
            </div>
            <div className="flex items-center justify-around my-auto">
              <div className="w-10 h-10 rounded-lg bg-white border border-mint flex flex-col items-center justify-center shadow-xs">
                <span className="text-[8px] font-bold text-darkEmerald">Agent 1</span>
                <span className="text-[7px] text-bodyText">Parser</span>
              </div>
              <div className="h-0.5 w-6 bg-brightEmerald" />
              <div className="w-12 h-12 rounded-xl bg-darkEmerald text-white flex flex-col items-center justify-center shadow-md">
                <span className="text-[8px] font-bold text-mint">LangGraph</span>
                <span className="text-[7px] text-lightGreen">Router</span>
              </div>
              <div className="h-0.5 w-6 bg-brightEmerald" />
              <div className="w-10 h-10 rounded-lg bg-white border border-mint flex flex-col items-center justify-center shadow-xs">
                <span className="text-[8px] font-bold text-darkEmerald">Agent 2</span>
                <span className="text-[7px] text-bodyText">Executor</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-bodyText">
              <span>Vector Search: Qdrant Hybrid</span>
              <span className="font-semibold text-primaryGreen">Latency: 14ms</span>
            </div>
          </div>
        );

      case "product":
        // Modern SaaS Interface & Software Architecture
        return (
          <div className="w-full h-36 bg-gradient-to-br from-paleMint to-lightGreen rounded-xl p-3 flex flex-col justify-between border border-mint/50 relative overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-darkEmerald">
              <span className="flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-primaryGreen" />
                SAAS_CLOUD_ARCHITECTURE
              </span>
              <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-mint">
                NEXT.JS 14
              </span>
            </div>
            <div className="bg-white/90 rounded-lg p-2 border border-mint/60 my-auto shadow-xs">
              <div className="flex items-center justify-between border-b border-gray-100 pb-1 mb-1 text-[9px] font-bold text-forest">
                <span>Enterprise Dashboard</span>
                <span className="text-brightEmerald font-mono">99.99% Uptime</span>
              </div>
              <div className="grid grid-cols-3 gap-1">
                <div className="bg-lightGreen p-1 rounded text-center">
                  <div className="text-[7px] text-bodyText">Throughput</div>
                  <div className="text-[9px] font-bold text-forest">42k req/s</div>
                </div>
                <div className="bg-lightGreen p-1 rounded text-center">
                  <div className="text-[7px] text-bodyText">P99 SLA</div>
                  <div className="text-[9px] font-bold text-forest">48 ms</div>
                </div>
                <div className="bg-lightGreen p-1 rounded text-center">
                  <div className="text-[7px] text-bodyText">Tenants</div>
                  <div className="text-[9px] font-bold text-forest">100% Isolated</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-bodyText">
              <span>TypeScript • React Native • Tailwind</span>
              <span className="font-semibold text-primaryGreen">Zero Downtime</span>
            </div>
          </div>
        );

      case "cloud":
        // Cloud Infrastructure & Connected Data Pipelines
        return (
          <div className="w-full h-36 bg-gradient-to-br from-paleMint to-lightGreen rounded-xl p-3 flex flex-col justify-between border border-mint/50 relative overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-darkEmerald">
              <span className="flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-brightEmerald" />
                DATA_LAKEHOUSE_PIPELINE
              </span>
              <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-mint">
                KUBERNETES
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-auto">
              <div className="bg-white p-1.5 rounded border border-mint/60 text-center">
                <div className="text-[8px] text-bodyText font-mono">Stream</div>
                <div className="text-[9px] font-bold text-forest">Kafka / Airflow</div>
              </div>
              <div className="bg-darkEmerald text-white p-1.5 rounded text-center shadow-xs">
                <div className="text-[8px] text-mint font-mono">Warehouse</div>
                <div className="text-[9px] font-bold text-white">PostgreSQL</div>
              </div>
              <div className="bg-white p-1.5 rounded border border-mint/60 text-center">
                <div className="text-[8px] text-bodyText font-mono">Vector DB</div>
                <div className="text-[9px] font-bold text-forest">Qdrant</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-bodyText">
              <span>CI/CD: GitHub Actions</span>
              <span className="font-semibold text-primaryGreen">Terraform IaC</span>
            </div>
          </div>
        );

      case "ops":
        // AI Monitoring & System Optimization Interface
        return (
          <div className="w-full h-36 bg-gradient-to-br from-paleMint to-lightGreen rounded-xl p-3 flex flex-col justify-between border border-mint/50 relative overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-darkEmerald">
              <span className="flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-brightEmerald animate-pulse" />
                AGENTOPS_TELEMETRY
              </span>
              <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-mint">
                LIVE METRICS
              </span>
            </div>
            <div className="bg-white p-2 rounded-lg border border-mint/60 my-auto space-y-1">
              <div className="flex justify-between text-[9px] text-bodyText font-mono">
                <span>Model Hallucination Rate:</span>
                <span className="font-bold text-primaryGreen">0.02% (Target &lt; 0.1%)</span>
              </div>
              <div className="w-full bg-lightGreen h-1.5 rounded-full overflow-hidden">
                <div className="bg-brightEmerald h-full w-[98%]" />
              </div>
              <div className="flex justify-between text-[9px] text-bodyText font-mono pt-0.5">
                <span>Token Spend Optimization:</span>
                <span className="font-bold text-darkEmerald">-42% vs Baseline</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-bodyText">
              <span>24/7 Incident Response</span>
              <span className="font-semibold text-primaryGreen">Continuous Eval</span>
            </div>
          </div>
        );

      case "marketing":
        // AI-Powered Marketing Analytics & Creative Studio
        return (
          <div className="w-full h-36 bg-gradient-to-br from-paleMint to-lightGreen rounded-xl p-3 flex flex-col justify-between border border-mint/50 relative overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-darkEmerald">
              <span className="flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-brightEmerald" />
                GROWTH_ENGINE_AI
              </span>
              <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-mint">
                ROAS OPTIMIZER
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 my-auto">
              <div className="bg-white p-1.5 rounded border border-mint/60">
                <div className="text-[8px] text-bodyText">Creative Variations</div>
                <div className="text-[11px] font-bold text-forest">140+ Assets/Wk</div>
              </div>
              <div className="bg-white p-1.5 rounded border border-mint/60">
                <div className="text-[8px] text-bodyText">Lead Conversion</div>
                <div className="text-[11px] font-bold text-primaryGreen">+38.4% Lift</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-bodyText">
              <span>Meta Ads • Google PMax • Email Nurture</span>
              <span className="font-semibold text-primaryGreen">Algorithmic</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="services-overview" className="py-14 md:py-16 bg-transparent relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-mint to-transparent" />
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paleMint text-darkEmerald text-xs font-bold tracking-wider uppercase border border-mint/60">
            <Sparkles className="w-3.5 h-3.5 text-primaryGreen" />
            <span>Complete Technology Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-forest tracking-tight">
            End-to-End Digital Engineering & AI Solutions
          </h2>
          <p className="text-base sm:text-lg text-bodyText leading-relaxed">
            From strategic consulting to intelligent product development and
            ongoing optimization, explore our complete range of enterprise
            technology capabilities.
          </p>
        </div>

        {/* 6 Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICE_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredCard(cat.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group bg-white/75 hover:bg-white/90 backdrop-blur-md rounded-2xl border border-[#D8EDE2] hover:border-[#35B979] hover:ring-2 hover:ring-[#35B979]/25 shadow-[0_8px_24px_rgba(33,155,101,0.08)] hover:shadow-[0_22px_50px_rgba(33,155,101,0.22)] hover:-translate-y-2 transition-all duration-300 p-6 flex flex-col justify-between relative overflow-hidden cursor-pointer"
            >
              <div className="space-y-4">
                {/* Visual Asset Header */}
                {renderVisual(cat.illustrationType)}

                {/* Service Header Info */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-mono font-bold text-primaryGreen bg-paleMint px-2.5 py-0.5 rounded-md border border-mint">
                    Division {cat.number}
                  </span>
                  <span className="text-xs text-bodyText-muted font-medium">
                    {cat.subservices.length} Specialized Offerings
                  </span>
                </div>

                {/* Category Title */}
                <h3 className="text-xl font-heading font-bold text-forest group-hover:text-primaryGreen transition-colors">
                  {cat.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-bodyText leading-relaxed">
                  {cat.shortDescription}
                </p>

                {/* Capabilities Pills */}
                <div className="space-y-1.5 pt-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-bodyText-muted">
                    Key Capabilities
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-lightGreen text-darkEmerald border border-mint/40"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer: Explore Services CTA */}
              <div className="mt-6 pt-4 border-t border-softGrey-border flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectCategoryModal(cat)}
                  className="text-sm font-bold text-darkEmerald group-hover:text-primaryGreen flex items-center gap-1.5 transition-colors"
                >
                  <span>Explore All {cat.subservices.length} Offerings</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="w-8 h-8 rounded-full bg-lightGreen group-hover:bg-darkEmerald group-hover:text-white text-darkEmerald flex items-center justify-center transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
