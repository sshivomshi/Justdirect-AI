"use client";

import React from "react";
import {
  Sparkles,
  Cpu,
  Bot,
  Workflow,
  Globe,
  Code2,
  Terminal,
  Flame,
  Database,
  Server,
  Box,
  Layers,
  Cloud,
  GitBranch,
  Zap,
  ShieldCheck,
} from "lucide-react";

interface EcosystemBrand {
  name: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ECOSYSTEM_BRANDS: EcosystemBrand[] = [
  { name: "OpenAI", tag: "GPT-4o / o3", icon: Bot },
  { name: "Anthropic", tag: "Claude Models", icon: Sparkles },
  { name: "Google Gemini", tag: "Multimodal AI", icon: Zap },
  { name: "LangGraph", tag: "Agent Swarms", icon: Workflow },
  { name: "LangChain", tag: "Orchestration", icon: Layers },
  { name: "Next.js", tag: "React SSR", icon: Globe },
  { name: "TypeScript", tag: "Strict Core", icon: Code2 },
  { name: "Python", tag: "AI / ML Runtime", icon: Terminal },
  { name: "PyTorch", tag: "Deep Learning", icon: Cpu },
  { name: "Qdrant", tag: "Vector RAG", icon: Database },
  { name: "Kubernetes", tag: "Scale Mesh", icon: Server },
  { name: "Docker", tag: "Containers", icon: Box },
  { name: "Firebase", tag: "Realtime Cloud", icon: Flame },
  { name: "AWS & GCP", tag: "Cloud Infra", icon: Cloud },
  { name: "Terraform", tag: "IaC Pipelines", icon: ShieldCheck },
  { name: "GitHub Actions", tag: "CI/CD Ops", icon: GitBranch },
];

const MarqueeTrack: React.FC<{ ariaHidden?: boolean }> = ({ ariaHidden }) => (
  <div
    className="flex items-center gap-3.5 sm:gap-4 pr-3.5 sm:pr-4 shrink-0"
    aria-hidden={ariaHidden}
  >
    {ECOSYSTEM_BRANDS.map((brand) => {
      const Icon = brand.icon;
      return (
        <div
          key={`${brand.name}-${ariaHidden ? "dup" : "orig"}`}
          className="group/item flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-gray-200 hover:border-[#0A0A0A] shadow-sm hover:shadow-md transition-all duration-200 shrink-0 cursor-default"
        >
          <div className="w-8 h-8 rounded-lg bg-[#111827] group-hover/item:bg-[#C30A0F] text-white flex items-center justify-center transition-colors duration-200 shrink-0">
            <Icon className="w-4 h-4" />
          </div>
          <div className="text-left">
            <div className="text-[13px] font-heading font-bold text-[#111827] group-hover/item:text-[#C30A0F] leading-none transition-colors">
              {brand.name}
            </div>
            <div className="text-[10px] font-mono text-gray-500 mt-1 leading-none">
              {brand.tag}
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

export const TechMarqueeBanner: React.FC = () => {
  return (
    <section
      aria-label="AI Brands and Development Stack Marquee"
      className="w-full bg-[#FAFAFA]/90 border-y border-gray-200/80 py-5 sm:py-6 overflow-hidden relative"
    >
      {/* Top Eyebrow Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3.5 flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C30A0F] animate-pulse" />
        <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-gray-500">
          Powered By Leading AI Models &amp; Production Engineering Tools
        </span>
      </div>

      {/* Seamless Right-to-Left Infinite Loop Track with Soft Edge Mask */}
      <div
        className="marquee-group relative w-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
        }}
      >
        <div className="animate-jd-marquee-rtl">
          <MarqueeTrack />
          <MarqueeTrack ariaHidden />
        </div>
      </div>
    </section>
  );
};
