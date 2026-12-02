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

interface CenteredHubProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  roundedClass?: string;
  dur?: number;
}

/** Keeps the hub strictly centered via static wrapper while pulsing cleanly inside. */
const CenteredHub: React.FC<CenteredHubProps> = ({
  title,
  subtitle,
  eyebrow,
  roundedClass = "rounded-xl",
  dur = 3,
}) => (
  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
    <motion.div
      animate={{ scale: [1, 1.045, 1] }}
      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
      className={`px-3 py-1.5 ${roundedClass} bg-gradient-to-b from-[#3B0B10] to-[#1D080A] border border-red-500/60 shadow-[0_0_16px_rgba(195,10,15,0.4)] group-hover:shadow-[0_0_24px_rgba(239,68,68,0.7)] text-center transition-shadow`}
    >
      {eyebrow && (
        <div className="text-[6.5px] font-mono text-red-300 leading-none mb-0.5">
          {eyebrow}
        </div>
      )}
      <div className="text-[9px] font-bold text-white leading-tight whitespace-nowrap">
        {title}
      </div>
      <div className="text-[7px] font-mono text-red-300 leading-tight whitespace-nowrap">
        {subtitle}
      </div>
    </motion.div>
  </div>
);

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({
  onSelectCategoryModal,
  onSelectSubservice,
}) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Domain-specific architectural pattern + animated topology for each of the 6 divisions
  const renderVisual = (type: ServiceCategory["illustrationType"]) => {
    const shellClass =
      "w-full h-44 rounded-xl p-3.5 flex flex-col justify-between relative overflow-hidden border border-red-500/25 group-hover:border-red-500/50 bg-gradient-to-br from-[#121215] via-[#0B0B0D] to-[#1D080A] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300";

    switch (type) {
      case "strategy":
        // Pattern: Blueprint engineering grid + strategic compass target rings
        return (
          <div className={shellClass}>
            {/* Blueprint Coordinate Grid */}
            <div
              className="absolute inset-0 opacity-75 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(239,68,68,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(239,68,68,0.16) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />

            <div className="relative flex-1 my-1 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Strategy Radar Rings & Compass Crosshairs */}
                <circle cx="160" cy="48" r="24" fill="none" stroke="rgba(239, 68, 68, 0.42)" strokeDasharray="3 3" strokeWidth="1.1" />
                <circle cx="160" cy="48" r="42" fill="none" stroke="rgba(255, 255, 255, 0.22)" strokeDasharray="2 4" strokeWidth="1" />
                <line x1="160" y1="2" x2="160" y2="94" stroke="rgba(239,68,68,0.2)" strokeDasharray="2 3" />
                <line x1="112" y1="48" x2="208" y2="48" stroke="rgba(255,255,255,0.16)" strokeDasharray="2 3" />

                {/* Roadmap Branches */}
                <MindmapBranch
                  d="M160 48 C115 48, 95 20, 54 20"
                  stroke="rgba(239, 68, 68, 0.65)"
                  dotColor="#EF4444"
                  dur="2.4s"
                  begin="0s"
                  endpoint={{ cx: 54, cy: 20, fill: "#EF4444" }}
                />
                <MindmapBranch
                  d="M160 48 C115 48, 95 76, 54 76"
                  stroke="rgba(255, 255, 255, 0.4)"
                  dotColor="#F3F4F6"
                  dur="3s"
                  begin="0.6s"
                  endpoint={{ cx: 54, cy: 76, fill: "#E5E7EB" }}
                />
                <MindmapBranch
                  d="M160 48 C205 48, 225 20, 266 20"
                  stroke="rgba(239, 68, 68, 0.65)"
                  dotColor="#EF4444"
                  dur="2.7s"
                  begin="1.1s"
                  endpoint={{ cx: 266, cy: 20, fill: "#EF4444" }}
                />
                <MindmapBranch
                  d="M160 48 C205 48, 225 76, 266 76"
                  stroke="rgba(239, 68, 68, 0.72)"
                  dotColor="#FCA5A5"
                  dur="2.5s"
                  begin="0.3s"
                  dashed
                  endpoint={{ cx: 266, cy: 76, fill: "#EF4444" }}
                />
              </svg>

              <CenteredHub title="AI Core" subtitle="ROI 4.2x" roundedClass="rounded-lg" dur={3} />

              <div className="absolute left-1 top-1 px-2 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 group-hover:-translate-y-0.5 transition-all duration-300 text-left">
                <div className="text-[8px] font-bold text-white">01. Audit</div>
                <div className="text-[7px] font-mono text-red-300">100% Mapped</div>
              </div>

              <div className="absolute left-1 bottom-1 px-2 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-white/40 group-hover:translate-y-0.5 transition-all duration-300 text-left">
                <div className="text-[8px] font-bold text-white">02. Feasibility</div>
                <div className="text-[7px] font-mono text-gray-300">Risk Cleared</div>
              </div>

              <div className="absolute right-1 top-1 px-2 py-1 rounded-md bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 group-hover:-translate-y-0.5 transition-all duration-300 text-right">
                <div className="text-[8px] font-bold text-white">03. Blueprint</div>
                <div className="text-[7px] font-mono text-red-300">Arch Spec</div>
              </div>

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
        // Pattern: Neural circuit traces + diagonal dot matrix + agent swarm ring
        return (
          <div className={shellClass}>
            {/* Micro Neural Dot Matrix */}
            <div
              className="absolute inset-0 opacity-45 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(239, 68, 68, 0.38) 1px, transparent 0)",
                backgroundSize: "12px 12px",
              }}
            />

            <div className="relative flex-1 my-1 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Neural Circuit PCB Traces & Hexagonal Swarm Core */}
                <path d="M18 14 L92 14 L112 32" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
                <path d="M302 82 L228 82 L208 64" fill="none" stroke="rgba(239,68,68,0.4)" strokeWidth="1.2" />
                <path d="M18 82 L88 82 L106 66" fill="none" stroke="rgba(239,68,68,0.28)" strokeWidth="1" />
                <path d="M302 14 L232 14 L214 30" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
                <polygon points="160,14 190,31 190,65 160,82 130,65 130,31" fill="none" stroke="rgba(239,68,68,0.45)" strokeWidth="1.2" />
                <polygon points="160,22 183,35 183,61 160,74 137,61 137,35" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />

                <MindmapBranch d="M160 48 C115 48, 98 20, 62 20" stroke="rgba(239, 68, 68, 0.65)" dotColor="#EF4444" dur="2.3s" begin="0.2s" />
                <MindmapBranch d="M160 48 C115 48, 98 76, 62 76" stroke="rgba(255, 255, 255, 0.4)" dotColor="#F3F4F6" dur="2.9s" begin="0.8s" />
                <MindmapBranch d="M160 48 C205 48, 222 20, 258 20" stroke="rgba(239, 68, 68, 0.65)" dotColor="#EF4444" dur="2.5s" begin="0s" />
                <MindmapBranch d="M160 48 C205 48, 222 76, 258 76" stroke="rgba(239, 68, 68, 0.72)" dotColor="#FCA5A5" dur="2.7s" begin="1.2s" />
              </svg>

              <CenteredHub title="LangGraph" subtitle="Orchestrator" roundedClass="rounded-xl" dur={2.8} />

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
        // Pattern: UI wireframe modular brackets + cross-grid architecture layers
        return (
          <div className={shellClass}>
            {/* Subtle Architectural Wireframe Window Pattern */}
            <div
              className="absolute inset-0 opacity-45 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 0), linear-gradient(to right, rgba(239,68,68,0.16) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            <div className="relative flex-1 my-1 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Layered App Frame & Window Chrome Guides */}
                <rect x="44" y="8" width="232" height="80" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.24)" strokeDasharray="4 3" strokeWidth="1.1" />
                <line x1="44" y1="20" x2="276" y2="20" stroke="rgba(239,68,68,0.26)" strokeWidth="1" />
                <circle cx="53" cy="14" r="1.6" fill="#EF4444" opacity="0.7" />
                <circle cx="59" cy="14" r="1.6" fill="#FFFFFF" opacity="0.45" />
                <circle cx="65" cy="14" r="1.6" fill="#FFFFFF" opacity="0.3" />
                <line x1="62" y1="74" x2="258" y2="74" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />

                <MindmapBranch d="M160 48 C115 48, 95 22, 58 22" stroke="rgba(239, 68, 68, 0.65)" dotColor="#EF4444" dur="2.6s" begin="0s" />
                <MindmapBranch d="M160 48 C115 48, 95 74, 58 74" stroke="rgba(255, 255, 255, 0.4)" dotColor="#F3F4F6" dur="2.8s" begin="0.7s" />
                <MindmapBranch d="M160 48 C205 48, 225 22, 262 22" stroke="rgba(239, 68, 68, 0.65)" dotColor="#EF4444" dur="2.4s" begin="1.1s" />
                <MindmapBranch d="M160 48 C205 48, 225 74, 262 74" stroke="rgba(255, 255, 255, 0.4)" dotColor="#F3F4F6" dur="3.1s" begin="0.4s" />
              </svg>

              <CenteredHub title="App Mesh" subtitle="99.99% SLA" roundedClass="rounded-xl" dur={3.1} />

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
        // Pattern: Diagonal high-throughput pipeline lanes + left-to-right data flow
        return (
          <div className={shellClass}>
            {/* Diagonal Pipeline Lanes */}
            <div
              className="absolute inset-0 opacity-50 pointer-events-none"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(125deg, rgba(239,68,68,0.22) 0px, rgba(239,68,68,0.22) 1px, transparent 1px, transparent 14px)",
              }}
            />

            <div className="relative flex-1 my-1 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Parallel Stream Guide Rails & Directional Chevrons */}
                <line x1="16" y1="30" x2="304" y2="30" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="16" y1="48" x2="304" y2="48" stroke="rgba(239,68,68,0.28)" strokeWidth="1.2" />
                <line x1="16" y1="66" x2="304" y2="66" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="4 4" />
                <path d="M96 43 L102 48 L96 53 M224 34 L230 39 L224 44" fill="none" stroke="rgba(239,68,68,0.45)" strokeWidth="1.3" />

                <MindmapBranch d="M56 48 L122 48" stroke="rgba(239, 68, 68, 0.72)" dotColor="#EF4444" dur="1.8s" begin="0s" />
                <MindmapBranch d="M198 48 C222 48, 228 22, 258 22" stroke="rgba(239, 68, 68, 0.65)" dotColor="#EF4444" dur="2.4s" begin="0.5s" />
                <MindmapBranch d="M198 48 C222 48, 228 74, 258 74" stroke="rgba(255, 255, 255, 0.4)" dotColor="#F3F4F6" dur="2.7s" begin="0.9s" />
              </svg>

              {/* Stream Source */}
              <div className="absolute left-1 top-1/2 -translate-y-1/2 px-2.5 py-2 rounded-lg bg-[#16171B]/95 border border-white/20 group-hover:border-red-400/50 transition-colors duration-300">
                <div className="text-[7px] font-mono text-red-300">STREAM</div>
                <div className="text-[8.5px] font-bold text-white">Kafka / Airflow</div>
              </div>

              <CenteredHub
                eyebrow="WAREHOUSE"
                title="PostgreSQL"
                subtitle="Lakehouse"
                roundedClass="rounded-xl"
                dur={2.9}
              />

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
        // Pattern: Telemetry heartbeat waveform + continuous closed eval loop
        return (
          <div className={shellClass}>
            {/* Subtle Horizontal Telemetry Scanlines */}
            <div
              className="absolute inset-0 opacity-35 pointer-events-none"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 10px)",
              }}
            />

            <div className="relative flex-1 my-1 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Heartbeat / ECG Telemetry Waveform Backdrop */}
                <path
                  d="M0 54 L66 54 L80 30 L94 76 L108 18 L122 66 L136 54 L184 54 L198 32 L212 72 L226 20 L240 64 L254 54 L320 54"
                  fill="none"
                  stroke="rgba(239, 68, 68, 0.45)"
                  strokeWidth="1.5"
                />

                <MindmapBranch d="M160 48 C115 48, 95 22, 62 22" stroke="rgba(255, 255, 255, 0.4)" dotColor="#F3F4F6" dur="2.9s" begin="0.3s" />
                <MindmapBranch d="M160 48 C115 48, 95 74, 62 74" stroke="rgba(239, 68, 68, 0.68)" dotColor="#EF4444" dur="2.4s" begin="0s" />
                <MindmapBranch d="M160 48 C205 48, 225 22, 258 22" stroke="rgba(239, 68, 68, 0.65)" dotColor="#EF4444" dur="2.6s" begin="0.9s" />
                <MindmapBranch d="M160 48 C205 48, 225 74, 258 74" stroke="rgba(255, 255, 255, 0.4)" dotColor="#F3F4F6" dur="3.1s" begin="1.3s" />
              </svg>

              <CenteredHub title="Eval Engine" subtitle="99.98% Pass" roundedClass="rounded-xl" dur={3} />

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
        // Pattern: Ascending growth trend curve + revenue bar silhouettes
        return (
          <div className={shellClass}>
            {/* Subtle Vertical Growth Column Texture */}
            <div
              className="absolute inset-0 opacity-45 pointer-events-none"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(239,68,68,0.16) 0px, rgba(239,68,68,0.16) 1px, transparent 1px, transparent 16px)",
              }}
            />

            <div className="relative flex-1 my-1 flex items-center justify-center z-10">
              <svg
                viewBox="0 0 320 96"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Ascending Growth Momentum Curve + Revenue Bar Columns */}
                <path
                  d="M12 86 Q 96 76, 160 54 T 308 12"
                  fill="none"
                  stroke="rgba(239, 68, 68, 0.5)"
                  strokeWidth="1.6"
                  strokeDasharray="3 3"
                />
                {[24, 34, 46, 60, 76].map((h, i) => (
                  <g key={i}>
                    <rect
                      x={194 + i * 20}
                      y={92 - h}
                      width="9"
                      height={h}
                      rx="2"
                      fill="rgba(239, 68, 68, 0.22)"
                    />
                    <rect
                      x={194 + i * 20}
                      y={92 - h}
                      width="9"
                      height="2"
                      rx="1"
                      fill="rgba(239, 68, 68, 0.65)"
                    />
                  </g>
                ))}

                <MindmapBranch d="M160 48 C115 48, 95 22, 62 22" stroke="rgba(239, 68, 68, 0.65)" dotColor="#EF4444" dur="2.5s" begin="0s" />
                <MindmapBranch d="M160 48 C115 48, 95 74, 62 74" stroke="rgba(255, 255, 255, 0.4)" dotColor="#F3F4F6" dur="2.8s" begin="0.7s" />
                <MindmapBranch d="M160 48 C205 48, 225 22, 258 22" stroke="rgba(255, 255, 255, 0.4)" dotColor="#F3F4F6" dur="3s" begin="0.4s" />
                <MindmapBranch d="M160 48 C205 48, 225 74, 258 74" stroke="rgba(239, 68, 68, 0.68)" dotColor="#EF4444" dur="2.3s" begin="1.1s" />
              </svg>

              <CenteredHub title="ROAS Core" subtitle="+38.4% Lift" roundedClass="rounded-xl" dur={2.9} />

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
    <section id="services-overview" className="py-10 md:py-12 bg-white relative overflow-hidden scroll-mt-20">
      {/* Hairline Divider */}
      <div className="absolute top-0 inset-x-0 h-px bg-gray-100" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-8 md:mb-10">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredCard(cat.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className="theme-card group p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden cursor-pointer"
            >
              <div className="space-y-2.5">
                {/* Visual Asset Header */}
                {renderVisual(cat.illustrationType)}

                {/* Service Header Info */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] font-mono font-bold text-[#C30A0F] bg-red-50 px-2 py-0.5 rounded-md border border-red-200 group-hover:border-[#0A0A0A] transition-colors">
                    Division {cat.number}
                  </span>
                  <span className="text-[11px] text-bodyText-muted font-medium">
                    {cat.subservices.length} Specialized Offerings
                  </span>
                </div>

                {/* Category Title */}
                <h3 className="text-[18px] font-heading font-bold text-[#111827] group-hover:text-[#C30A0F] leading-snug transition-colors">
                  {cat.title}
                </h3>

                {/* Short Description */}
                <p className="text-[13px] text-bodyText leading-snug line-clamp-2">
                  {cat.shortDescription}
                </p>

                {/* Compact Capabilities Pills */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-bodyText-muted">
                    Key Capabilities
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-gray-50 text-[#111827] border border-gray-200 group-hover:border-gray-300 transition-colors"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer: Explore Services CTA */}
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onSelectCategoryModal(cat)}
                  className="text-[13px] font-bold text-[#111827] group-hover:text-[#C30A0F] flex items-center gap-1.5 transition-colors"
                >
                  <span>Explore All {cat.subservices.length} Offerings</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="w-7 h-7 rounded-full bg-red-50 group-hover:bg-[#C30A0F] group-hover:text-white text-[#C30A0F] flex items-center justify-center transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
