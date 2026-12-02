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

interface MindmapBranchProps {
  d: string;
  stroke?: string;
  dotColor?: string;
  dur?: string;
  begin?: string;
  dashed?: boolean;
  endpoint?: { cx: number; cy: number; fill?: string };
}

/** Reusable SVG mindmap edge with a continuously traveling data signal pulse. */
const MindmapBranch: React.FC<MindmapBranchProps> = ({
  d,
  stroke = "rgba(239, 68, 68, 0.55)",
  dotColor = "#EF4444",
  dur = "2.8s",
  begin = "0s",
  dashed = false,
  endpoint,
}) => (
  <g>
    <path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth="1.45"
      strokeDasharray={dashed ? "3 2" : undefined}
    />
    {/* Traveling outer glow */}
    <circle r="4" fill={dotColor} opacity="0.28">
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite" path={d} />
    </circle>
    {/* Traveling bright signal dot */}
    <circle r="2" fill={dotColor}>
      <animateMotion dur={dur} begin={begin} repeatCount="indefinite" path={d} />
    </circle>
    {endpoint && (
      <circle
        cx={endpoint.cx}
        cy={endpoint.cy}
        r="2.5"
        fill={endpoint.fill ?? dotColor}
      />
    )}
  </g>
);

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({
  onSelectCategoryModal,
  onSelectSubservice,
}) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Dark obsidian & crimson architectural mindmap visuals for each of the 6 divisions
  const renderVisual = (type: ServiceCategory["illustrationType"]) => {
    const shellClass =
      "w-full h-44 rounded-xl p-3.5 flex flex-col justify-between relative overflow-hidden border border-red-500/25 group-hover:border-red-500/50 bg-gradient-to-br from-[#121215] via-[#0B0B0D] to-[#1D080A] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300";

    const dotGridOverlay = (
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(239, 68, 68, 0.35) 1px, transparent 0)",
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

            {/* Mindmap SVG + Nodes */}
            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <MindmapBranch
                  d="M160 48 C115 48, 95 22, 54 22"
                  stroke="rgba(239, 68, 68, 0.55)"
                  dotColor="#EF4444"
                  dur="2.4s"
                  begin="0s"
                  endpoint={{ cx: 54, cy: 22, fill: "#EF4444" }}
                />
                <MindmapBranch
                  d="M160 48 C115 48, 95 74, 54 74"
                  stroke="rgba(255, 255, 255, 0.35)"
                  dotColor="#F3F4F6"
                  dur="3s"
                  begin="0.6s"
                  endpoint={{ cx: 54, cy: 74, fill: "#E5E7EB" }}
                />
                <MindmapBranch
                  d="M160 48 C205 48, 225 22, 266 22"
                  stroke="rgba(239, 68, 68, 0.55)"
                  dotColor="#EF4444"
                  dur="2.7s"
                  begin="1.1s"
                  endpoint={{ cx: 266, cy: 22, fill: "#EF4444" }}
                />
                <MindmapBranch
                  d="M160 48 C205 48, 225 74, 266 74"
                  stroke="rgba(239, 68, 68, 0.65)"
                  dotColor="#FCA5A5"
                  dur="2.5s"
                  begin="0.3s"
                  dashed
                  endpoint={{ cx: 266, cy: 74, fill: "#EF4444" }}
                />
              </svg>

              {/* Center Hub */}
              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-[#240B0D] border border-red-500/55 shadow-[0_0_16px_rgba(195,10,15,0.35)] group-hover:shadow-[0_0_22px_rgba(239,68,68,0.65)] text-center transition-shadow"
              >
                <div className="text-[9px] font-bold text-white leading-tight">AI Core</div>
                <div className="text-[7px] font-mono text-red-300">ROI 4.2x</div>
              </motion.div>

              {/* Top-Left Node */}
              <div className="absolute left-1 top-1 px-2 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 group-hover:-translate-y-0.5 transition-all duration-300 text-left">
                <div className="text-[8px] font-bold text-white">01. Audit</div>
                <div className="text-[7px] font-mono text-red-300">100% Mapped</div>
              </div>

              {/* Bottom-Left Node */}
              <div className="absolute left-1 bottom-1 px-2 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-white/40 group-hover:translate-y-0.5 transition-all duration-300 text-left">
                <div className="text-[8px] font-bold text-white">02. Feasibility</div>
                <div className="text-[7px] font-mono text-gray-300">Risk Cleared</div>
              </div>

              {/* Top-Right Node */}
              <div className="absolute right-1 top-1 px-2 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 group-hover:-translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">03. Blueprint</div>
                <div className="text-[7px] font-mono text-red-300">Arch Spec</div>
              </div>

              {/* Bottom-Right Node */}
              <div className="absolute right-1 bottom-1 px-2 py-1 rounded-md bg-[#16171B]/95 border border-red-500/45 group-hover:border-red-400 group-hover:translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">04. Rollout</div>
                <div className="text-[7px] font-mono text-red-300">Exec Gate</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-gray-300 relative z-10">
              <span>Enterprise ROI Target: 4.2x</span>
              <span className="font-semibold text-red-400">Governance: Active</span>
            </div>
          </div>
        );

      case "robotics":
        // Multi-Agent Swarm Mindmap Graph
        return (
          <div className={shellClass}>
            {dotGridOverlay}

            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <MindmapBranch d="M160 48 C115 48, 98 20, 62 20" stroke="rgba(239, 68, 68, 0.55)" dotColor="#EF4444" dur="2.3s" begin="0.2s" />
                <MindmapBranch d="M160 48 C115 48, 98 76, 62 76" stroke="rgba(255, 255, 255, 0.35)" dotColor="#F3F4F6" dur="2.9s" begin="0.8s" />
                <MindmapBranch d="M160 48 C205 48, 222 20, 258 20" stroke="rgba(239, 68, 68, 0.55)" dotColor="#EF4444" dur="2.5s" begin="0s" />
                <MindmapBranch d="M160 48 C205 48, 222 76, 258 76" stroke="rgba(239, 68, 68, 0.65)" dotColor="#FCA5A5" dur="2.7s" begin="1.2s" />
              </svg>

              {/* Center Hub: LangGraph Router */}
              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-xl bg-gradient-to-b from-[#3B0B10] to-[#1D080A] border border-red-500/60 shadow-[0_0_18px_rgba(195,10,15,0.4)] group-hover:shadow-[0_0_24px_rgba(239,68,68,0.68)] text-center transition-shadow"
              >
                <div className="text-[9px] font-bold text-white leading-tight">LangGraph</div>
                <div className="text-[7px] font-mono text-red-300">Orchestrator</div>
              </motion.div>

              <div className="absolute left-1 top-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 group-hover:-translate-y-0.5 transition-all duration-300">
                <div className="text-[8px] font-bold text-white">Parser Agent</div>
                <div className="text-[7px] font-mono text-red-300">Ingest</div>
              </div>

              <div className="absolute left-1 bottom-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-white/40 group-hover:translate-y-0.5 transition-all duration-300">
                <div className="text-[8px] font-bold text-white">Qdrant RAG</div>
                <div className="text-[7px] font-mono text-gray-300">Hybrid Memory</div>
              </div>

              <div className="absolute right-1 top-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 group-hover:-translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">Tool Executor</div>
                <div className="text-[7px] font-mono text-red-300">Autonomous</div>
              </div>

              <div className="absolute right-1 bottom-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-red-500/45 group-hover:border-red-400 group-hover:translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">Guardrails</div>
                <div className="text-[7px] font-mono text-red-300">Verified</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-gray-300 relative z-10">
              <span>Vector Search: Qdrant Hybrid</span>
              <span className="font-semibold text-red-400">Latency: 14ms</span>
            </div>
          </div>
        );

      case "product":
        // SaaS Cloud Architecture Mindmap
        return (
          <div className={shellClass}>
            {dotGridOverlay}

            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <MindmapBranch d="M160 48 C115 48, 95 22, 58 22" stroke="rgba(239, 68, 68, 0.55)" dotColor="#EF4444" dur="2.6s" begin="0s" />
                <MindmapBranch d="M160 48 C115 48, 95 74, 58 74" stroke="rgba(255, 255, 255, 0.35)" dotColor="#F3F4F6" dur="2.8s" begin="0.7s" />
                <MindmapBranch d="M160 48 C205 48, 225 22, 262 22" stroke="rgba(239, 68, 68, 0.55)" dotColor="#EF4444" dur="2.4s" begin="1.1s" />
                <MindmapBranch d="M160 48 C205 48, 225 74, 262 74" stroke="rgba(255, 255, 255, 0.35)" dotColor="#F3F4F6" dur="3.1s" begin="0.4s" />
              </svg>

              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 3.1, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-[#240B0D] border border-red-500/55 shadow-[0_0_16px_rgba(195,10,15,0.35)] group-hover:shadow-[0_0_22px_rgba(239,68,68,0.65)] text-center transition-shadow"
              >
                <div className="text-[9px] font-bold text-white">App Mesh</div>
                <div className="text-[7px] font-mono text-red-300">99.99% SLA</div>
              </motion.div>

              <div className="absolute left-1 top-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 group-hover:-translate-y-0.5 transition-all duration-300">
                <div className="text-[8px] font-bold text-white">Web &amp; Mobile</div>
                <div className="text-[7px] font-mono text-red-300">React / RN</div>
              </div>

              <div className="absolute left-1 bottom-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-white/40 group-hover:translate-y-0.5 transition-all duration-300">
                <div className="text-[8px] font-bold text-white">API Gateway</div>
                <div className="text-[7px] font-mono text-gray-300">42k req/s</div>
              </div>

              <div className="absolute right-1 top-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 group-hover:-translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">Edge Cache</div>
                <div className="text-[7px] font-mono text-red-300">48ms P99</div>
              </div>

              <div className="absolute right-1 bottom-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-white/40 group-hover:translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">Multi-Tenant</div>
                <div className="text-[7px] font-mono text-gray-300">Isolated</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-gray-300 relative z-10">
              <span>TypeScript • React Native • Tailwind</span>
              <span className="font-semibold text-red-400">Zero Downtime</span>
            </div>
          </div>
        );

      case "cloud":
        // Data Lakehouse Pipeline Mindmap
        return (
          <div className={shellClass}>
            {dotGridOverlay}

            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <MindmapBranch d="M56 48 L118 48" stroke="rgba(239, 68, 68, 0.6)" dotColor="#EF4444" dur="1.9s" begin="0s" />
                <MindmapBranch d="M198 48 C222 48, 228 22, 258 22" stroke="rgba(239, 68, 68, 0.55)" dotColor="#EF4444" dur="2.4s" begin="0.5s" />
                <MindmapBranch d="M198 48 C222 48, 228 74, 258 74" stroke="rgba(255, 255, 255, 0.35)" dotColor="#F3F4F6" dur="2.7s" begin="0.9s" />
              </svg>

              {/* Stream Source */}
              <div className="absolute left-1 top-1/2 -translate-y-1/2 px-2.5 py-2 rounded-lg bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 transition-colors duration-300">
                <div className="text-[7px] font-mono text-red-300">STREAM</div>
                <div className="text-[8.5px] font-bold text-white">Kafka / Airflow</div>
              </div>

              {/* Center Warehouse */}
              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-xl bg-gradient-to-b from-[#3B0B10] to-[#1D080A] border border-red-500/60 shadow-[0_0_16px_rgba(195,10,15,0.35)] group-hover:shadow-[0_0_22px_rgba(239,68,68,0.65)] text-center transition-shadow"
              >
                <div className="text-[7px] font-mono text-red-300">WAREHOUSE</div>
                <div className="text-[9px] font-bold text-white">PostgreSQL</div>
              </motion.div>

              {/* Right Top Vector */}
              <div className="absolute right-1 top-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 group-hover:-translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">Vector DB</div>
                <div className="text-[7px] font-mono text-red-300">Qdrant Index</div>
              </div>

              {/* Right Bottom Cloud Infra */}
              <div className="absolute right-1 bottom-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-white/40 group-hover:translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">K8s Cluster</div>
                <div className="text-[7px] font-mono text-gray-300">Auto-Scale</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-gray-300 relative z-10">
              <span>CI/CD: GitHub Actions</span>
              <span className="font-semibold text-red-400">Terraform IaC</span>
            </div>
          </div>
        );

      case "ops":
        // AgentOps Observability & Optimization Mindmap
        return (
          <div className={shellClass}>
            {dotGridOverlay}

            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <MindmapBranch d="M160 48 C115 48, 95 22, 62 22" stroke="rgba(255, 255, 255, 0.35)" dotColor="#F3F4F6" dur="2.9s" begin="0.3s" />
                <MindmapBranch d="M160 48 C115 48, 95 74, 62 74" stroke="rgba(239, 68, 68, 0.6)" dotColor="#EF4444" dur="2.4s" begin="0s" />
                <MindmapBranch d="M160 48 C205 48, 225 22, 258 22" stroke="rgba(239, 68, 68, 0.55)" dotColor="#EF4444" dur="2.6s" begin="0.9s" />
                <MindmapBranch d="M160 48 C205 48, 225 74, 258 74" stroke="rgba(255, 255, 255, 0.35)" dotColor="#F3F4F6" dur="3.1s" begin="1.3s" />
              </svg>

              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-[#240B0D] border border-red-500/55 shadow-[0_0_16px_rgba(195,10,15,0.35)] group-hover:shadow-[0_0_22px_rgba(239,68,68,0.65)] text-center transition-shadow"
              >
                <div className="text-[9px] font-bold text-white">Eval Engine</div>
                <div className="text-[7px] font-mono text-red-300">99.98% Pass</div>
              </motion.div>

              <div className="absolute left-1 top-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-white/40 group-hover:-translate-y-0.5 transition-all duration-300">
                <div className="text-[8px] font-bold text-white">Hallucination</div>
                <div className="text-[7px] font-mono text-gray-300">0.02% Rate</div>
              </div>

              <div className="absolute left-1 bottom-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-red-500/45 group-hover:border-red-400 group-hover:translate-y-0.5 transition-all duration-300">
                <div className="text-[8px] font-bold text-white">Drift Alert</div>
                <div className="text-[7px] font-mono text-red-300">Auto-Guard</div>
              </div>

              <div className="absolute right-1 top-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 group-hover:-translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">Token Spend</div>
                <div className="text-[7px] font-mono text-red-300">-42% Cost</div>
              </div>

              <div className="absolute right-1 bottom-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-white/40 group-hover:translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">Prompt Cache</div>
                <div className="text-[7px] font-mono text-gray-300">Active Hit</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-gray-300 relative z-10">
              <span>24/7 Incident Response</span>
              <span className="font-semibold text-red-400">Continuous Eval</span>
            </div>
          </div>
        );

      case "marketing":
        // AI Marketing Growth Engine Mindmap
        return (
          <div className={shellClass}>
            {dotGridOverlay}

            <div className="relative flex-1 my-1.5 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <MindmapBranch d="M160 48 C115 48, 95 22, 62 22" stroke="rgba(239, 68, 68, 0.55)" dotColor="#EF4444" dur="2.5s" begin="0s" />
                <MindmapBranch d="M160 48 C115 48, 95 74, 62 74" stroke="rgba(255, 255, 255, 0.35)" dotColor="#F3F4F6" dur="2.8s" begin="0.7s" />
                <MindmapBranch d="M160 48 C205 48, 225 22, 258 22" stroke="rgba(255, 255, 255, 0.35)" dotColor="#F3F4F6" dur="3s" begin="0.4s" />
                <MindmapBranch d="M160 48 C205 48, 225 74, 258 74" stroke="rgba(239, 68, 68, 0.6)" dotColor="#EF4444" dur="2.3s" begin="1.1s" />
              </svg>

              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-[#240B0D] border border-red-500/55 shadow-[0_0_16px_rgba(195,10,15,0.35)] group-hover:shadow-[0_0_22px_rgba(239,68,68,0.65)] text-center transition-shadow"
              >
                <div className="text-[9px] font-bold text-white">ROAS Core</div>
                <div className="text-[7px] font-mono text-red-300">+38.4% Lift</div>
              </motion.div>

              <div className="absolute left-1 top-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 group-hover:-translate-y-0.5 transition-all duration-300">
                <div className="text-[8px] font-bold text-white">Creatives</div>
                <div className="text-[7px] font-mono text-red-300">140+ / Wk</div>
              </div>

              <div className="absolute left-1 bottom-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-white/40 group-hover:translate-y-0.5 transition-all duration-300">
                <div className="text-[8px] font-bold text-white">Attribution</div>
                <div className="text-[7px] font-mono text-gray-300">Multi-Touch</div>
              </div>

              <div className="absolute right-1 top-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-white/40 group-hover:-translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">Paid Media</div>
                <div className="text-[7px] font-mono text-gray-300">Meta &amp; PMax</div>
              </div>

              <div className="absolute right-1 bottom-1 px-2.5 py-1 rounded-md bg-[#16171B]/95 border border-red-500/45 group-hover:border-red-400 group-hover:translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">Nurture AI</div>
                <div className="text-[7px] font-mono text-red-300">Auto-Convert</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[9.5px] text-gray-300 relative z-10">
              <span>Meta Ads • Google PMax • Email</span>
              <span className="font-semibold text-red-400">Algorithmic</span>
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
                  <span className="text-xs font-mono font-bold text-[#C30A0F] bg-red-50 px-2.5 py-0.5 rounded-md border border-red-200">
                    Division {cat.number}
                  </span>
                  <span className="text-xs text-bodyText-muted font-medium">
                    {cat.subservices.length} Specialized Offerings
                  </span>
                </div>

                {/* Category Title */}
                <h3 className="text-xl font-heading font-bold text-[#111827] group-hover:text-[#C30A0F] transition-colors">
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
                        className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-gray-50 text-[#111827] border border-gray-200"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer: Explore Services CTA */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectCategoryModal(cat)}
                  className="text-sm font-bold text-[#111827] group-hover:text-[#C30A0F] flex items-center gap-1.5 transition-colors"
                >
                  <span>Explore All {cat.subservices.length} Offerings</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="w-8 h-8 rounded-full bg-red-50 group-hover:bg-[#C30A0F] group-hover:text-white text-[#C30A0F] flex items-center justify-center transition-colors">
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
