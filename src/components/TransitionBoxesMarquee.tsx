"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SERVICE_CATEGORIES, ServiceCategory, SubService } from "@/data/servicesData";

interface SolutionBoxItem {
  tag: string;
  title: string;
  description: string;
  sectors: string;
  image: string;
  categoryId: string;
  subserviceId: string;
}

const SOLUTION_BOX_ITEMS: SolutionBoxItem[] = [
  {
    tag: "AI Engineering",
    title: "Agentic AI Systems",
    description: "Autonomous multi-agent workflows & tool orchestration.",
    sectors: "FinTech · Logistics · SaaS · Telecom",
    image: "/images/sol-agentic-ai.jpg",
    categoryId: "ai-development",
    subserviceId: "agentic-ai-development",
  },
  {
    tag: "Knowledge AI",
    title: "Enterprise RAG Search",
    description: "Grounded retrieval over enterprise docs with citations.",
    sectors: "Healthcare · Legal · Banking · EdTech",
    image: "/images/sol-rag-search.jpg",
    categoryId: "ai-development",
    subserviceId: "rag-enterprise-knowledge",
  },
  {
    tag: "Conversational AI",
    title: "Custom AI Copilots",
    description: "Domain-tuned assistants & intelligent support bots.",
    sectors: "SaaS · E-Commerce · Hospitality · EdTech",
    image: "/images/sol-ai-copilots.jpg",
    categoryId: "ai-development",
    subserviceId: "ai-chatbots-conversational",
  },
  {
    tag: "Real-Time Voice",
    title: "Voice AI Agents",
    description: "Sub-second conversational voice workflows & routing.",
    sectors: "Telecom · Healthcare · Travel · Banking",
    image: "/images/sol-voice-ai.jpg",
    categoryId: "ai-development",
    subserviceId: "voice-ai-development",
  },
  {
    tag: "Digital Product",
    title: "SaaS & Web Platforms",
    description: "Scalable full-stack web, mobile & streaming apps.",
    sectors: "SaaS · Real Estate · FinTech · Retail",
    image: "/images/sol-saas-platforms.jpg",
    categoryId: "digital-product",
    subserviceId: "saas-product-development",
  },
  {
    tag: "Cloud & DevOps",
    title: "Cloud & MLOps Scale",
    description: "Resilient Kubernetes pipelines & automated deployment.",
    sectors: "Cybersecurity · Manufacturing · Energy",
    image: "/images/sol-cloud-mlops.jpg",
    categoryId: "data-cloud-devops",
    subserviceId: "mlops-llmops",
  },
  {
    tag: "AI Strategy",
    title: "AI Roadmaps & Audits",
    description: "Readiness assessments, ROI strategy & governance.",
    sectors: "Insurance · Legal · Finance · Enterprise",
    image: "/images/sol-ai-strategy.jpg",
    categoryId: "ai-consulting",
    subserviceId: "ai-strategy-roadmap",
  },
  {
    tag: "Growth Solutions",
    title: "AI Growth & Marketing",
    description: "Automated ad creatives, lead gen & AI SEO.",
    sectors: "E-Commerce · Media · Marketing · Retail",
    image: "/images/sol-ai-growth.jpg",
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
      className="flex items-stretch gap-5 sm:gap-7 lg:gap-8 pr-5 sm:pr-7 lg:pr-8 shrink-0"
      aria-hidden={ariaHidden}
    >
      {SOLUTION_BOX_ITEMS.map((item) => (
        <button
          key={`${item.title}-${ariaHidden ? "dup" : "orig"}`}
          type="button"
          tabIndex={ariaHidden ? -1 : 0}
          onClick={() => onSelectItem(item)}
          className="group/box relative shrink-0 w-[290px] h-[245px] sm:w-[340px] sm:h-[255px] lg:w-[360px] lg:h-[260px] xl:w-[380px] xl:h-[268px] rounded-2xl bg-white/95 border border-gray-200/95 p-3.5 sm:p-4 shadow-[0_12px_32px_-12px_rgba(17,24,39,0.12)] hover:z-30 hover:scale-[1.045] hover:-translate-y-2 hover:border-[#0A0A0A] hover:shadow-[0_26px_48px_-12px_rgba(195,10,15,0.28),0_0_0_1px_#0A0A0A] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col justify-between text-left focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
        >
          {/* Floating Pop-Up Pill on Hover */}
          <div
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1.5 scale-95 opacity-0 group-hover/box:opacity-100 group-hover/box:translate-y-0 group-hover/box:scale-100 transition-all duration-200 ease-out z-40 whitespace-nowrap rounded-lg bg-[#111827] text-white px-3 py-1 text-[11px] font-semibold shadow-xl border border-[#C30A0F]/50 flex items-center gap-1"
            aria-hidden="true"
          >
            <span>Explore Solution</span>
            <ArrowUpRight className="w-3 h-3 text-[#EF4444]" />
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-[#111827] border-r border-b border-[#C30A0F]/50" />
          </div>

          {/* Top Artwork Header */}
          <div className="relative w-full h-[104px] sm:h-[112px] lg:h-[116px] xl:h-[118px] rounded-xl overflow-hidden border border-gray-100 group-hover/box:border-[#0A0A0A]/20 bg-white shrink-0 transition-colors duration-200">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 290px, (max-width: 1024px) 340px, 380px"
              className="object-cover object-center group-hover/box:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Bottom Content: Solution Category, Title, Summary & Covered Sectors */}
          <div className="pt-2 space-y-1 w-full min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full bg-slate-100 border border-slate-200/90 px-2.5 py-0.5 text-[9.5px] font-heading font-bold uppercase tracking-[0.06em] text-[#1E293B] truncate">
                {item.tag}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400 group-hover/box:text-[#C30A0F] group-hover/box:translate-x-0.5 group-hover/box:-translate-y-0.5 shrink-0 transition-all duration-200" />
            </div>
            <div className="text-[15.5px] sm:text-[17px] xl:text-[17.5px] font-heading font-extrabold text-[#111827] group-hover/box:text-[#C30A0F] leading-tight truncate transition-colors duration-200">
              {item.title}
            </div>
            <p className="text-[11.5px] sm:text-[12px] font-medium text-[#374151] leading-snug line-clamp-1">
              {item.description}
            </p>
            <div className="pt-0.5">
              <span className="block truncate rounded-md bg-red-50/90 border border-red-100 px-2 py-0.5 text-[10.5px] font-semibold text-[#9E060A]">
                Sectors: {item.sectors}
              </span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

export const TransitionBoxesMarquee: React.FC<TransitionBoxesMarqueeProps> = ({
  onSelectSubservice,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isPausedRef = useRef<boolean>(false);
  const manualPauseUntilRef = useRef<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      const halfWidth = el.scrollWidth / 2;
      if (
        !isPausedRef.current &&
        now >= manualPauseUntilRef.current &&
        halfWidth > 0
      ) {
        el.scrollLeft += dt * 0.05;
        if (el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleSwipe = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;

    const halfWidth = el.scrollWidth / 2;
    const stepSize = el.clientWidth < 640 ? 310 : 412;

    if (direction === "left" && el.scrollLeft < stepSize) {
      el.scrollLeft += halfWidth;
    } else if (direction === "right" && el.scrollLeft >= halfWidth) {
      el.scrollLeft -= halfWidth;
    }

    manualPauseUntilRef.current = performance.now() + 2500;
    el.scrollBy({
      left: direction === "left" ? -stepSize : stepSize,
      behavior: "smooth",
    });
  };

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
      className="w-full relative z-20 pt-0 pb-1 sm:pb-2 -mt-6 overflow-x-clip bg-transparent"
      onMouseEnter={() => {
        isPausedRef.current = true;
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
        setIsHovered(false);
      }}
    >
      {/* Left Swipe Arrow */}
      <button
        type="button"
        onClick={() => handleSwipe("left")}
        aria-label="Previous solution card"
        className={`absolute left-3 sm:left-5 top-[56%] -translate-y-1/2 z-40 w-9 h-9 rounded-full bg-white/95 border border-gray-200/95 shadow-md text-[#111827] hover:bg-[#C30A0F] hover:text-white hover:border-[#C30A0F] hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40 ${
          isHovered ? "opacity-100" : "opacity-85"
        }`}
      >
        <ChevronLeft className="w-4 h-4" strokeWidth={2.4} />
      </button>

      {/* Right Swipe Arrow */}
      <button
        type="button"
        onClick={() => handleSwipe("right")}
        aria-label="Next solution card"
        className={`absolute right-3 sm:right-5 top-[56%] -translate-y-1/2 z-40 w-9 h-9 rounded-full bg-white/95 border border-gray-200/95 shadow-md text-[#111827] hover:bg-[#C30A0F] hover:text-white hover:border-[#C30A0F] hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40 ${
          isHovered ? "opacity-100" : "opacity-85"
        }`}
      >
        <ChevronRight className="w-4 h-4" strokeWidth={2.4} />
      </button>

      <div
        ref={scrollRef}
        className="w-full overflow-x-auto pt-11 pb-5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
        }}
      >
        <div className="flex w-max items-stretch">
          <SolutionSquareTrack onSelectItem={handleSelectItem} />
          <SolutionSquareTrack ariaHidden onSelectItem={handleSelectItem} />
        </div>
      </div>
    </section>
  );
};
