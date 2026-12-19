"use client";

import React from "react";
import {
  Bot,
  Cpu,
  Layers,
  Cloud,
  Workflow,
  ShieldCheck,
  Database,
  Sparkles,
} from "lucide-react";

interface MovingBoxItem {
  tag: string;
  title: string;
  subtitle: string;
  target: string;
  icon: React.ReactNode;
}

const MOVING_BOX_ITEMS: MovingBoxItem[] = [
  {
    tag: "AI Agents",
    title: "Autonomous Agent Swarms",
    subtitle: "Multi-step reasoning & tool execution",
    target: "services-overview",
    icon: <Bot className="w-5 h-5" />,
  },
  {
    tag: "Neural Ops",
    title: "Sub-10ms Inference",
    subtitle: "Low-latency model serving",
    target: "philosophy",
    icon: <Cpu className="w-5 h-5" />,
  },
  {
    tag: "Engineering",
    title: "Full-Stack AI Products",
    subtitle: "Web, mobile & streaming UI",
    target: "services-overview",
    icon: <Layers className="w-5 h-5" />,
  },
  {
    tag: "Enterprise RAG",
    title: "Grounded Knowledge",
    subtitle: "Cited enterprise retrieval",
    target: "services-overview",
    icon: <Database className="w-5 h-5" />,
  },
  {
    tag: "Automation",
    title: "Self-Healing Workflows",
    subtitle: "API & ERP orchestration",
    target: "process",
    icon: <Workflow className="w-5 h-5" />,
  },
  {
    tag: "Cloud Scale",
    title: "Zero-Downtime DevOps",
    subtitle: "Kubernetes & cloud-agnostic",
    target: "engagement",
    icon: <Cloud className="w-5 h-5" />,
  },
  {
    tag: "Governance",
    title: "Enterprise Guardrails",
    subtitle: "Deterministic evals & RBAC",
    target: "philosophy",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    tag: "Strategy",
    title: "AI ROI Roadmaps",
    subtitle: "Architecture to launch",
    target: "services-overview",
    icon: <Sparkles className="w-5 h-5" />,
  },
];

function MovingBoxTrack({
  ariaHidden = false,
  onNavigate,
}: {
  ariaHidden?: boolean;
  onNavigate: (targetId: string) => void;
}) {
  return (
    <div
      className="flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6 shrink-0"
      aria-hidden={ariaHidden}
    >
      {MOVING_BOX_ITEMS.map((item) => (
        <button
          key={`${item.title}-${ariaHidden ? "dup" : "orig"}`}
          type="button"
          tabIndex={ariaHidden ? -1 : 0}
          onClick={() => onNavigate(item.target)}
          className="group/box text-left w-[275px] sm:w-[295px] shrink-0 rounded-2xl bg-white/95 border border-gray-200/90 px-4 py-3.5 shadow-[0_8px_24px_-8px_rgba(17,24,39,0.08)] hover:border-[#0A0A0A] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-8px_rgba(10,10,10,0.14)] transition-all duration-200 cursor-pointer flex items-center gap-3.5 focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
        >
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200/80 text-[#C30A0F] group-hover/box:bg-[#C30A0F] group-hover/box:border-[#0A0A0A] group-hover/box:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
            {item.icon}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C30A0F]">
              {item.tag}
            </div>
            <div className="text-[13.5px] font-heading font-extrabold text-[#111827] group-hover/box:text-[#C30A0F] leading-snug truncate transition-colors duration-200">
              {item.title}
            </div>
            <div className="text-[11.5px] font-medium text-[#374151] leading-snug truncate">
              {item.subtitle}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

export const TransitionBoxesMarquee: React.FC = () => {
  const handleNavigate = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      aria-label="Core AI Engineering Capabilities Strip"
      className="w-full relative z-10 py-5 sm:py-6 overflow-hidden bg-transparent"
    >
      <div
        className="marquee-group w-full overflow-hidden py-1"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
      >
        <div className="animate-jd-marquee-rtl">
          <MovingBoxTrack onNavigate={handleNavigate} />
          <MovingBoxTrack ariaHidden onNavigate={handleNavigate} />
        </div>
      </div>
    </section>
  );
};
