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
  ArrowUpRight,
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
    title: "Autonomous Swarms",
    subtitle: "Multi-step reasoning & tool execution",
    target: "services-overview",
    icon: <Bot className="w-4 h-4" />,
  },
  {
    tag: "Neural Ops",
    title: "Sub-10ms Inference",
    subtitle: "Low-latency model serving",
    target: "philosophy",
    icon: <Cpu className="w-4 h-4" />,
  },
  {
    tag: "Engineering",
    title: "Full-Stack AI Apps",
    subtitle: "Web, mobile & streaming UI",
    target: "services-overview",
    icon: <Layers className="w-4 h-4" />,
  },
  {
    tag: "RAG",
    title: "Enterprise Knowledge",
    subtitle: "Cited retrieval & guardrails",
    target: "services-overview",
    icon: <Database className="w-4 h-4" />,
  },
  {
    tag: "Automation",
    title: "Self-Healing Flows",
    subtitle: "API & ERP orchestration",
    target: "process",
    icon: <Workflow className="w-4 h-4" />,
  },
  {
    tag: "Cloud",
    title: "Zero-Downtime Scale",
    subtitle: "Kubernetes & cloud-agnostic",
    target: "engagement",
    icon: <Cloud className="w-4 h-4" />,
  },
  {
    tag: "Security",
    title: "AI Governance",
    subtitle: "Deterministic evals & RBAC",
    target: "philosophy",
    icon: <ShieldCheck className="w-4 h-4" />,
  },
  {
    tag: "Strategy",
    title: "AI ROI Roadmaps",
    subtitle: "Architecture to launch",
    target: "services-overview",
    icon: <Sparkles className="w-4 h-4" />,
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
      className="flex items-center gap-4 sm:gap-5 pr-4 sm:pr-5 shrink-0"
      aria-hidden={ariaHidden}
    >
      {MOVING_BOX_ITEMS.map((item) => (
        <button
          key={`${item.title}-${ariaHidden ? "dup" : "orig"}`}
          type="button"
          tabIndex={ariaHidden ? -1 : 0}
          onClick={() => onNavigate(item.target)}
          className="group/box relative shrink-0 rounded-xl bg-white/95 border border-gray-200/95 px-3.5 py-2.5 shadow-[0_6px_18px_-6px_rgba(17,24,39,0.09)] hover:z-30 hover:scale-[1.12] hover:-translate-y-2.5 hover:border-[#0A0A0A] hover:shadow-[0_20px_36px_-10px_rgba(195,10,15,0.25),0_0_0_1px_#0A0A0A] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex items-center gap-2.5 text-left focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
        >
          {/* Floating Pop-Up Detail Pill on Hover */}
          <div
            className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 translate-y-1.5 scale-95 opacity-0 group-hover/box:opacity-100 group-hover/box:translate-y-0 group-hover/box:scale-100 transition-all duration-200 ease-out z-40 whitespace-nowrap rounded-lg bg-[#111827] text-white px-2.5 py-1.5 text-[11px] font-medium shadow-xl border border-[#C30A0F]/50 flex items-center gap-1.5"
            aria-hidden="true"
          >
            <span>{item.subtitle}</span>
            <ArrowUpRight className="w-3 h-3 text-[#EF4444]" />
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#111827] border-r border-b border-[#C30A0F]/50" />
          </div>

          <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-200/80 text-[#C30A0F] group-hover/box:bg-[#C30A0F] group-hover/box:border-[#0A0A0A] group-hover/box:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
            {item.icon}
          </div>

          <div className="leading-tight whitespace-nowrap">
            <div className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-[#C30A0F]">
              {item.tag}
            </div>
            <div className="text-[13px] font-heading font-extrabold text-[#111827] group-hover/box:text-[#C30A0F] transition-colors duration-200">
              {item.title}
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
      className="w-full relative z-20 pt-0 pb-2 sm:pb-3 -mt-6 overflow-x-clip bg-transparent"
    >
      <div
        className="marquee-group w-full overflow-x-clip pt-14 pb-5"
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
