"use client";

import React from "react";
import {
  Bot,
  Database,
  MessageSquareCode,
  AudioLines,
  Layers,
  Cloud,
  Compass,
  Megaphone,
  ArrowUpRight,
} from "lucide-react";
import { SERVICE_CATEGORIES, ServiceCategory, SubService } from "@/data/servicesData";

interface SolutionBoxItem {
  tag: string;
  title: string;
  description: string;
  categoryId: string;
  subserviceId: string;
  icon: React.ReactNode;
}

const SOLUTION_BOX_ITEMS: SolutionBoxItem[] = [
  {
    tag: "AI Engineering",
    title: "Agentic AI Systems",
    description: "Autonomous multi-agent workflows & tool orchestration.",
    categoryId: "ai-development",
    subserviceId: "agentic-ai-development",
    icon: <Bot className="w-5 h-5" />,
  },
  {
    tag: "Knowledge AI",
    title: "Enterprise RAG Search",
    description: "Grounded retrieval over enterprise docs with citations.",
    categoryId: "ai-development",
    subserviceId: "rag-enterprise-knowledge",
    icon: <Database className="w-5 h-5" />,
  },
  {
    tag: "Conversational AI",
    title: "Custom AI Copilots",
    description: "Domain-tuned assistants & intelligent support bots.",
    categoryId: "ai-development",
    subserviceId: "ai-chatbots-conversational",
    icon: <MessageSquareCode className="w-5 h-5" />,
  },
  {
    tag: "Real-Time Voice",
    title: "Voice AI Agents",
    description: "Sub-second conversational voice workflows & routing.",
    categoryId: "ai-development",
    subserviceId: "voice-ai-development",
    icon: <AudioLines className="w-5 h-5" />,
  },
  {
    tag: "Digital Product",
    title: "SaaS & Web Platforms",
    description: "Scalable full-stack web, mobile & streaming apps.",
    categoryId: "digital-product",
    subserviceId: "saas-product-development",
    icon: <Layers className="w-5 h-5" />,
  },
  {
    tag: "Cloud & DevOps",
    title: "Cloud & MLOps Scale",
    description: "Resilient Kubernetes pipelines & automated deployment.",
    categoryId: "data-cloud-devops",
    subserviceId: "mlops-llmops",
    icon: <Cloud className="w-5 h-5" />,
  },
  {
    tag: "AI Strategy",
    title: "AI Roadmaps & Audits",
    description: "Readiness assessments, ROI strategy & governance.",
    categoryId: "ai-consulting",
    subserviceId: "ai-strategy-roadmap",
    icon: <Compass className="w-5 h-5" />,
  },
  {
    tag: "Growth Solutions",
    title: "AI Growth & Marketing",
    description: "Automated ad creatives, lead gen & AI SEO.",
    categoryId: "ai-marketing-growth",
    subserviceId: "ai-marketing-automation",
    icon: <Megaphone className="w-5 h-5" />,
  },
];

interface TransitionBoxesMarqueeProps {
  onSelectSubservice?: (service: SubService, category: ServiceCategory) => void;
}

function SolutionSquareTrack({
  ariaHidden = false,
  onSelectItem,
}: {
  ariaHidden?: boolean;
  onSelectItem: (item: SolutionBoxItem) => void;
}) {
  return (
    <div
      className="flex items-stretch gap-5 sm:gap-6 pr-5 sm:pr-6 shrink-0"
      aria-hidden={ariaHidden}
    >
      {SOLUTION_BOX_ITEMS.map((item) => (
        <button
          key={`${item.title}-${ariaHidden ? "dup" : "orig"}`}
          type="button"
          tabIndex={ariaHidden ? -1 : 0}
          onClick={() => onSelectItem(item)}
          className="group/box relative shrink-0 w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] rounded-2xl bg-white/95 border border-gray-200/95 p-4 sm:p-5 shadow-[0_10px_28px_-10px_rgba(17,24,39,0.1)] hover:z-30 hover:scale-[1.08] hover:-translate-y-2.5 hover:border-[#0A0A0A] hover:shadow-[0_24px_44px_-12px_rgba(195,10,15,0.28),0_0_0_1px_#0A0A0A] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col justify-between text-left focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
        >
          {/* Floating Pop-Up Pill on Hover */}
          <div
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1.5 scale-95 opacity-0 group-hover/box:opacity-100 group-hover/box:translate-y-0 group-hover/box:scale-100 transition-all duration-200 ease-out z-40 whitespace-nowrap rounded-lg bg-[#111827] text-white px-2.5 py-1 text-[11px] font-semibold shadow-xl border border-[#C30A0F]/50 flex items-center gap-1"
            aria-hidden="true"
          >
            <span>Explore Solution</span>
            <ArrowUpRight className="w-3 h-3 text-[#EF4444]" />
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#111827] border-r border-b border-[#C30A0F]/50" />
          </div>

          {/* Top Row: Icon Badge & Action Arrow */}
          <div className="flex items-center justify-between w-full">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-red-50 border border-red-200/80 text-[#C30A0F] group-hover/box:bg-[#C30A0F] group-hover/box:border-[#0A0A0A] group-hover/box:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
              {item.icon}
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover/box:text-[#C30A0F] group-hover/box:translate-x-0.5 group-hover/box:-translate-y-0.5 transition-all duration-200" />
          </div>

          {/* Bottom Content: Solution Category, Title & Short Summary */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C30A0F]">
              {item.tag}
            </div>
            <div className="text-[15px] sm:text-[16px] font-heading font-extrabold text-[#111827] group-hover/box:text-[#C30A0F] leading-snug transition-colors duration-200">
              {item.title}
            </div>
            <p className="text-[12px] font-medium text-[#374151] leading-snug line-clamp-2">
              {item.description}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}

export const TransitionBoxesMarquee: React.FC<TransitionBoxesMarqueeProps> = ({
  onSelectSubservice,
}) => {
  const handleSelectItem = (item: SolutionBoxItem) => {
    const category = SERVICE_CATEGORIES.find((c) => c.id === item.categoryId);
    const subservice = category?.subservices.find((s) => s.id === item.subserviceId);

    if (onSelectSubservice && category && subservice) {
      onSelectSubservice(subservice, category);
      return;
    }

    const el = document.getElementById("services-overview");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      aria-label="Solutions We Deliver Marquee"
      className="w-full relative z-20 pt-0 pb-2 sm:pb-3 -mt-8 overflow-x-clip bg-transparent"
    >
      <div
        className="marquee-group w-full overflow-x-clip pt-16 pb-7"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
      >
        <div className="animate-jd-marquee-rtl">
          <SolutionSquareTrack onSelectItem={handleSelectItem} />
          <SolutionSquareTrack ariaHidden onSelectItem={handleSelectItem} />
        </div>
      </div>
    </section>
  );
};
