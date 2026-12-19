"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_CATEGORIES, ServiceCategory, SubService } from "@/data/servicesData";

interface SolutionBoxItem {
  tag: string;
  title: string;
  description: string;
  image: string;
  categoryId: string;
  subserviceId: string;
}

const SOLUTION_BOX_ITEMS: SolutionBoxItem[] = [
  {
    tag: "AI Engineering",
    title: "Agentic AI Systems",
    description: "Autonomous multi-agent workflows & tool orchestration.",
    image: "/images/division-ai.jpg",
    categoryId: "ai-development",
    subserviceId: "agentic-ai-development",
  },
  {
    tag: "Knowledge AI",
    title: "Enterprise RAG Search",
    description: "Grounded retrieval over enterprise docs with citations.",
    image: "/images/philosophy-autonomous.jpg",
    categoryId: "ai-development",
    subserviceId: "rag-enterprise-knowledge",
  },
  {
    tag: "Conversational AI",
    title: "Custom AI Copilots",
    description: "Domain-tuned assistants & intelligent support bots.",
    image: "/images/hero-ai-core.jpg",
    categoryId: "ai-development",
    subserviceId: "ai-chatbots-conversational",
  },
  {
    tag: "Real-Time Voice",
    title: "Voice AI Agents",
    description: "Sub-second conversational voice workflows & routing.",
    image: "/images/division-ops.jpg",
    categoryId: "ai-development",
    subserviceId: "voice-ai-development",
  },
  {
    tag: "Digital Product",
    title: "SaaS & Web Platforms",
    description: "Scalable full-stack web, mobile & streaming apps.",
    image: "/images/division-product.jpg",
    categoryId: "digital-product",
    subserviceId: "saas-product-development",
  },
  {
    tag: "Cloud & DevOps",
    title: "Cloud & MLOps Scale",
    description: "Resilient Kubernetes pipelines & automated deployment.",
    image: "/images/division-cloud.jpg",
    categoryId: "data-cloud-devops",
    subserviceId: "mlops-llmops",
  },
  {
    tag: "AI Strategy",
    title: "AI Roadmaps & Audits",
    description: "Readiness assessments, ROI strategy & governance.",
    image: "/images/division-strategy.jpg",
    categoryId: "ai-consulting",
    subserviceId: "ai-strategy-roadmap",
  },
  {
    tag: "Growth Solutions",
    title: "AI Growth & Marketing",
    description: "Automated ad creatives, lead gen & AI SEO.",
    image: "/images/division-marketing.jpg",
    categoryId: "ai-marketing-growth",
    subserviceId: "ai-marketing-automation",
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
          className="group/box relative shrink-0 w-[210px] h-[210px] sm:w-[230px] sm:h-[230px] rounded-2xl bg-white/95 border border-gray-200/95 p-3 sm:p-3.5 shadow-[0_10px_28px_-10px_rgba(17,24,39,0.1)] hover:z-30 hover:scale-[1.08] hover:-translate-y-2.5 hover:border-[#0A0A0A] hover:shadow-[0_24px_44px_-12px_rgba(195,10,15,0.28),0_0_0_1px_#0A0A0A] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col justify-between text-left focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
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

          {/* Top Artwork Header */}
          <div className="relative w-full h-[106px] sm:h-[118px] rounded-xl overflow-hidden border border-gray-100 group-hover/box:border-[#0A0A0A]/20 bg-white shrink-0 transition-colors duration-200">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 210px, 230px"
              className="object-cover object-center group-hover/box:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Bottom Content: Solution Category, Title & Short Summary */}
          <div className="pt-2.5 space-y-1 w-full min-w-0">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-[#C30A0F] truncate">
                {item.tag}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover/box:text-[#C30A0F] group-hover/box:translate-x-0.5 group-hover/box:-translate-y-0.5 shrink-0 transition-all duration-200" />
            </div>
            <div className="text-[14.5px] sm:text-[15px] font-heading font-extrabold text-[#111827] group-hover/box:text-[#C30A0F] leading-tight truncate transition-colors duration-200">
              {item.title}
            </div>
            <p className="text-[11px] font-medium text-[#374151] leading-snug line-clamp-2">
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
