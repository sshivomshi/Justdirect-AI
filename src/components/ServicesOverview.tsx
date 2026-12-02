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

  // Dark-themed interactive architectural mindmap visuals for each of the 6 divisions
  const renderVisual = (type: ServiceCategory["illustrationType"]) => {
    const shellClass =
      "w-full h-44 rounded-xl p-3.5 flex flex-col justify-between relative overflow-hidden border border-[#10B981]/25 bg-gradient-to-br from-[#06241B] via-[#041711] to-[#082B20] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]";

    const dotGridOverlay = (
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(52, 211, 153, 0.35) 1px, transparent 0)",
          backgroundSize: "14px 14px",
        }}
      />
    );

    switch (type) {
      case "strategy":
        // AI Strategy Blueprint Mindmap
        return (
          <div className={shellClass}>
            {dotGridOverlay}
            <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300 relative z-10">
              <span className="flex items-center gap-1.5 font-bold tracking-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                TRANSFORMATION_ROADMAP
              </span>
              <span className="text-[9px] bg-[#0B3527] text-emerald-200 px-2 py-0.5 rounded border border-emerald-400/30">
                STRATEGY MAP
              </span>
            </div>

            {/* Mindmap SVG + Nodes */}
            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Curved Mindmap Branches from Core */}
                <path d="M160 48 C115 48, 95 22, 54 22" fill="none" stroke="rgba(52, 211, 153, 0.45)" strokeWidth="1.4" />
                <path d="M160 48 C115 48, 95 74, 54 74" fill="none" stroke="rgba(52, 211, 153, 0.45)" strokeWidth="1.4" />
                <path d="M160 48 C205 48, 225 22, 266 22" fill="none" stroke="rgba(52, 211, 153, 0.45)" strokeWidth="1.4" />
                <path d="M160 48 C205 48, 225 74, 266 74" fill="none" stroke="rgba(239, 68, 68, 0.55)" strokeWidth="1.4" strokeDasharray="3 2" />

                {/* Endpoint Connection Dots */}
                <circle cx="54" cy="22" r="2.5" fill="#34D399" />
                <circle cx="54" cy="74" r="2.5" fill="#34D399" />
                <circle cx="266" cy="22" r="2.5" fill="#34D399" />
                <circle cx="266" cy="74" r="2.5" fill="#EF4444" />
              </svg>

              {/* Center Hub */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[#0C3B2C] border border-emerald-400/50 shadow-[0_0_16px_rgba(16,185,129,0.28)] text-center">
                <div className="text-[9px] font-bold text-white leading-tight">AI Core</div>
                <div className="text-[7px] font-mono text-emerald-300">ROI 4.2x</div>
              </div>

              {/* Top-Left Node */}
              <div className="absolute left-1 top-1 px-2 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/30 text-left">
                <div className="text-[8px] font-bold text-white">01. Audit</div>
                <div className="text-[7px] font-mono text-emerald-300">100% Mapped</div>
              </div>

              {/* Bottom-Left Node */}
              <div className="absolute left-1 bottom-1 px-2 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/30 text-left">
                <div className="text-[8px] font-bold text-white">02. Feasibility</div>
                <div className="text-[7px] font-mono text-emerald-300">Risk Cleared</div>
              </div>

              {/* Top-Right Node */}
              <div className="absolute right-1 top-1 px-2 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/30 text-right">
                <div className="text-[8px] font-bold text-white">03. Blueprint</div>
                <div className="text-[7px] font-mono text-emerald-300">Arch Spec</div>
              </div>

              {/* Bottom-Right Node */}
              <div className="absolute right-1 bottom-1 px-2 py-1 rounded-md bg-[#09291E]/95 border border-red-400/40 text-right">
                <div className="text-[8px] font-bold text-white">04. Rollout</div>
                <div className="text-[7px] font-mono text-red-300">Exec Gate</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-emerald-100/75 relative z-10">
              <span>Enterprise ROI Target: 4.2x</span>
              <span className="font-semibold text-emerald-300">Governance: Active</span>
            </div>
          </div>
        );

      case "robotics":
        // Multi-Agent Swarm Mindmap Graph
        return (
          <div className={shellClass}>
            {dotGridOverlay}
            <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300 relative z-10">
              <span className="flex items-center gap-1.5 font-bold tracking-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                MULTI_AGENT_SWARM.io
              </span>
              <span className="text-[9px] bg-[#0B3527] text-emerald-200 px-2 py-0.5 rounded border border-emerald-400/30">
                STATEFUL GRAPH
              </span>
            </div>

            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <path d="M160 48 C115 48, 98 20, 62 20" fill="none" stroke="rgba(52, 211, 153, 0.5)" strokeWidth="1.5" />
                <path d="M160 48 C115 48, 98 76, 62 76" fill="none" stroke="rgba(52, 211, 153, 0.5)" strokeWidth="1.5" />
                <path d="M160 48 C205 48, 222 20, 258 20" fill="none" stroke="rgba(52, 211, 153, 0.5)" strokeWidth="1.5" />
                <path d="M160 48 C205 48, 222 76, 258 76" fill="none" stroke="rgba(239, 68, 68, 0.55)" strokeWidth="1.5" />
                <circle cx="110" cy="34" r="2" fill="#6EE7B7" />
                <circle cx="210" cy="34" r="2" fill="#6EE7B7" />
              </svg>

              {/* Center Hub: LangGraph Router */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-xl bg-gradient-to-b from-[#0F4C38] to-[#082B20] border border-emerald-400/60 shadow-[0_0_18px_rgba(16,185,129,0.35)] text-center">
                <div className="text-[9px] font-bold text-white leading-tight">LangGraph</div>
                <div className="text-[7px] font-mono text-emerald-300">Orchestrator</div>
              </div>

              <div className="absolute left-1 top-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35">
                <div className="text-[8px] font-bold text-white">Parser Agent</div>
                <div className="text-[7px] font-mono text-emerald-300">Ingest</div>
              </div>

              <div className="absolute left-1 bottom-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35">
                <div className="text-[8px] font-bold text-white">Qdrant RAG</div>
                <div className="text-[7px] font-mono text-emerald-300">Hybrid Memory</div>
              </div>

              <div className="absolute right-1 top-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35 text-right">
                <div className="text-[8px] font-bold text-white">Tool Executor</div>
                <div className="text-[7px] font-mono text-emerald-300">Autonomous</div>
              </div>

              <div className="absolute right-1 bottom-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-red-400/40 text-right">
                <div className="text-[8px] font-bold text-white">Guardrails</div>
                <div className="text-[7px] font-mono text-red-300">Verified</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-emerald-100/75 relative z-10">
              <span>Vector Search: Qdrant Hybrid</span>
              <span className="font-semibold text-emerald-300">Latency: 14ms</span>
            </div>
          </div>
        );

      case "product":
        // SaaS Cloud Architecture Mindmap
        return (
          <div className={shellClass}>
            {dotGridOverlay}
            <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300 relative z-10">
              <span className="flex items-center gap-1.5 font-bold tracking-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                SAAS_CLOUD_ARCH
              </span>
              <span className="text-[9px] bg-[#0B3527] text-emerald-200 px-2 py-0.5 rounded border border-emerald-400/30">
                NEXT.JS 14
              </span>
            </div>

            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <path d="M160 48 C115 48, 95 22, 58 22" fill="none" stroke="rgba(52, 211, 153, 0.48)" strokeWidth="1.4" />
                <path d="M160 48 C115 48, 95 74, 58 74" fill="none" stroke="rgba(52, 211, 153, 0.48)" strokeWidth="1.4" />
                <path d="M160 48 C205 48, 225 22, 262 22" fill="none" stroke="rgba(52, 211, 153, 0.48)" strokeWidth="1.4" />
                <path d="M160 48 C205 48, 225 74, 262 74" fill="none" stroke="rgba(52, 211, 153, 0.48)" strokeWidth="1.4" />
              </svg>

              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-[#0C3B2C] border border-emerald-400/50 shadow-[0_0_16px_rgba(16,185,129,0.3)] text-center">
                <div className="text-[9px] font-bold text-white">App Mesh</div>
                <div className="text-[7px] font-mono text-emerald-300">99.99% SLA</div>
              </div>

              <div className="absolute left-1 top-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35">
                <div className="text-[8px] font-bold text-white">Web &amp; Mobile</div>
                <div className="text-[7px] font-mono text-emerald-300">React / RN</div>
              </div>

              <div className="absolute left-1 bottom-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35">
                <div className="text-[8px] font-bold text-white">API Gateway</div>
                <div className="text-[7px] font-mono text-emerald-300">42k req/s</div>
              </div>

              <div className="absolute right-1 top-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35 text-right">
                <div className="text-[8px] font-bold text-white">Edge Cache</div>
                <div className="text-[7px] font-mono text-emerald-300">48ms P99</div>
              </div>

              <div className="absolute right-1 bottom-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35 text-right">
                <div className="text-[8px] font-bold text-white">Multi-Tenant</div>
                <div className="text-[7px] font-mono text-emerald-300">Isolated</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-emerald-100/75 relative z-10">
              <span>TypeScript • React Native • Tailwind</span>
              <span className="font-semibold text-emerald-300">Zero Downtime</span>
            </div>
          </div>
        );

      case "cloud":
        // Data Lakehouse Pipeline Mindmap
        return (
          <div className={shellClass}>
            {dotGridOverlay}
            <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300 relative z-10">
              <span className="flex items-center gap-1.5 font-bold tracking-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                DATA_LAKEHOUSE_PIPELINE
              </span>
              <span className="text-[9px] bg-[#0B3527] text-emerald-200 px-2 py-0.5 rounded border border-emerald-400/30">
                KUBERNETES
              </span>
            </div>

            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <path d="M56 48 L118 48" fill="none" stroke="rgba(52, 211, 153, 0.55)" strokeWidth="1.5" />
                <path d="M198 48 C222 48, 228 22, 258 22" fill="none" stroke="rgba(52, 211, 153, 0.5)" strokeWidth="1.5" />
                <path d="M198 48 C222 48, 228 74, 258 74" fill="none" stroke="rgba(52, 211, 153, 0.5)" strokeWidth="1.5" />
                <circle cx="95" cy="48" r="2.2" fill="#34D399" />
              </svg>

              {/* Stream Source */}
              <div className="absolute left-1 top-1/2 -translate-y-1/2 px-2.5 py-2 rounded-lg bg-[#09291E]/95 border border-emerald-500/35">
                <div className="text-[7px] font-mono text-emerald-300">STREAM</div>
                <div className="text-[8.5px] font-bold text-white">Kafka / Airflow</div>
              </div>

              {/* Center Warehouse */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-xl bg-gradient-to-b from-[#0F4C38] to-[#082B20] border border-emerald-400/60 shadow-[0_0_16px_rgba(16,185,129,0.3)] text-center">
                <div className="text-[7px] font-mono text-emerald-300">WAREHOUSE</div>
                <div className="text-[9px] font-bold text-white">PostgreSQL</div>
              </div>

              {/* Right Top Vector */}
              <div className="absolute right-1 top-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35 text-right">
                <div className="text-[8px] font-bold text-white">Vector DB</div>
                <div className="text-[7px] font-mono text-emerald-300">Qdrant Index</div>
              </div>

              {/* Right Bottom Cloud Infra */}
              <div className="absolute right-1 bottom-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35 text-right">
                <div className="text-[8px] font-bold text-white">K8s Cluster</div>
                <div className="text-[7px] font-mono text-emerald-300">Auto-Scale</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-emerald-100/75 relative z-10">
              <span>CI/CD: GitHub Actions</span>
              <span className="font-semibold text-emerald-300">Terraform IaC</span>
            </div>
          </div>
        );

      case "ops":
        // AgentOps Observability & Optimization Mindmap
        return (
          <div className={shellClass}>
            {dotGridOverlay}
            <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300 relative z-10">
              <span className="flex items-center gap-1.5 font-bold tracking-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                AGENTOPS_TELEMETRY
              </span>
              <span className="text-[9px] bg-[#0B3527] text-emerald-200 px-2 py-0.5 rounded border border-emerald-400/30">
                LIVE EVALS
              </span>
            </div>

            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <path d="M160 48 C115 48, 95 22, 62 22" fill="none" stroke="rgba(52, 211, 153, 0.48)" strokeWidth="1.4" />
                <path d="M160 48 C115 48, 95 74, 62 74" fill="none" stroke="rgba(239, 68, 68, 0.5)" strokeWidth="1.4" />
                <path d="M160 48 C205 48, 225 22, 258 22" fill="none" stroke="rgba(52, 211, 153, 0.48)" strokeWidth="1.4" />
                <path d="M160 48 C205 48, 225 74, 258 74" fill="none" stroke="rgba(52, 211, 153, 0.48)" strokeWidth="1.4" />
              </svg>

              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-[#0C3B2C] border border-emerald-400/55 shadow-[0_0_16px_rgba(16,185,129,0.28)] text-center">
                <div className="text-[9px] font-bold text-white">Eval Engine</div>
                <div className="text-[7px] font-mono text-emerald-300">99.98% Pass</div>
              </div>

              <div className="absolute left-1 top-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35">
                <div className="text-[8px] font-bold text-white">Hallucination</div>
                <div className="text-[7px] font-mono text-emerald-300">0.02% Rate</div>
              </div>

              <div className="absolute left-1 bottom-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-red-400/40">
                <div className="text-[8px] font-bold text-white">Drift Alert</div>
                <div className="text-[7px] font-mono text-red-300">Auto-Guard</div>
              </div>

              <div className="absolute right-1 top-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35 text-right">
                <div className="text-[8px] font-bold text-white">Token Spend</div>
                <div className="text-[7px] font-mono text-emerald-300">-42% Cost</div>
              </div>

              <div className="absolute right-1 bottom-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35 text-right">
                <div className="text-[8px] font-bold text-white">Prompt Cache</div>
                <div className="text-[7px] font-mono text-emerald-300">Active Hit</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-emerald-100/75 relative z-10">
              <span>24/7 Incident Response</span>
              <span className="font-semibold text-emerald-300">Continuous Eval</span>
            </div>
          </div>
        );

      case "marketing":
        // AI Marketing Growth Engine Mindmap
        return (
          <div className={shellClass}>
            {dotGridOverlay}
            <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300 relative z-10">
              <span className="flex items-center gap-1.5 font-bold tracking-tight">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                GROWTH_ENGINE_AI
              </span>
              <span className="text-[9px] bg-[#0B3527] text-emerald-200 px-2 py-0.5 rounded border border-emerald-400/30">
                ROAS OPTIMIZER
              </span>
            </div>

            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <path d="M160 48 C115 48, 95 22, 62 22" fill="none" stroke="rgba(52, 211, 153, 0.48)" strokeWidth="1.4" />
                <path d="M160 48 C115 48, 95 74, 62 74" fill="none" stroke="rgba(52, 211, 153, 0.48)" strokeWidth="1.4" />
                <path d="M160 48 C205 48, 225 22, 258 22" fill="none" stroke="rgba(52, 211, 153, 0.48)" strokeWidth="1.4" />
                <path d="M160 48 C205 48, 225 74, 258 74" fill="none" stroke="rgba(239, 68, 68, 0.55)" strokeWidth="1.4" />
              </svg>

              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-[#0C3B2C] border border-emerald-400/55 shadow-[0_0_16px_rgba(16,185,129,0.28)] text-center">
                <div className="text-[9px] font-bold text-white">ROAS Core</div>
                <div className="text-[7px] font-mono text-emerald-300">+38.4% Lift</div>
              </div>

              <div className="absolute left-1 top-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35">
                <div className="text-[8px] font-bold text-white">Creatives</div>
                <div className="text-[7px] font-mono text-emerald-300">140+ / Wk</div>
              </div>

              <div className="absolute left-1 bottom-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35">
                <div className="text-[8px] font-bold text-white">Attribution</div>
                <div className="text-[7px] font-mono text-emerald-300">Multi-Touch</div>
              </div>

              <div className="absolute right-1 top-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-emerald-500/35 text-right">
                <div className="text-[8px] font-bold text-white">Paid Media</div>
                <div className="text-[7px] font-mono text-emerald-300">Meta &amp; PMax</div>
              </div>

              <div className="absolute right-1 bottom-1 px-2.5 py-1 rounded-md bg-[#09291E]/95 border border-red-400/40 text-right">
                <div className="text-[8px] font-bold text-white">Nurture AI</div>
                <div className="text-[7px] font-mono text-red-300">Auto-Convert</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-emerald-100/75 relative z-10">
              <span>Meta Ads • Google PMax • Email</span>
              <span className="font-semibold text-emerald-300">Algorithmic</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="services-overview" className="py-14 md:py-16 bg-white relative overflow-hidden">
      {/* Hairline Divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gray-100" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 md:mb-12">
          <div className="theme-pill">
            <Sparkles className="w-3.5 h-3.5 text-[var(--color-emerald)]" />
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
              className="theme-card group p-6 flex flex-col justify-between relative overflow-hidden cursor-pointer"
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
