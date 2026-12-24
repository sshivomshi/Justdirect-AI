"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Wand2,
  Compass,
  Boxes,
  BadgeCheck,
  Orbit,
  Building2,
  CheckCircle2,
  ArrowRight,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Code2,
  Truck,
  Home,
  GraduationCap,
  Factory,
  Scale,
  Umbrella,
  Clapperboard,
  Plane,
  Zap,
  Radio,
  Lock,
  TrendingUp,
} from "lucide-react";
import { getClickableCardProps, scrollToSection } from "@/lib/cardInteraction";

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      title: "Innovation-Driven Engineering",
      desc: "Pushing boundaries with autonomous multi-agent graphs and multimodal neural pipelines.",
      icon: Zap,
      badgeCls: "bg-gradient-to-br from-[#C30A0F] to-[#E11D48] shadow-[0_6px_16px_-4px_rgba(195,10,15,0.45)]",
      target: "services-overview",
    },
    {
      title: "AI-First Development",
      desc: "Integrating cognitive reasoning, semantic search, and intelligence at the core architectural level.",
      icon: Wand2,
      badgeCls: "bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] shadow-[0_6px_16px_-4px_rgba(79,70,229,0.45)]",
      target: "services-overview",
    },
    {
      title: "Business-Focused Solutions",
      desc: "Prioritizing measurable operational efficiency, verifiable ROI, and strategic margin expansion.",
      icon: Compass,
      badgeCls: "bg-gradient-to-br from-[#D97706] to-[#EA580C] shadow-[0_6px_16px_-4px_rgba(217,119,6,0.45)]",
      target: "engagement",
    },
    {
      title: "Scalable Architecture",
      desc: "Cloud-native microservices, isolated multi-tenant databases, and sub-second P99 response times.",
      icon: Boxes,
      badgeCls: "bg-gradient-to-br from-[#0284C7] to-[#2563EB] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.45)]",
      target: "process",
    },
    {
      title: "Reliable Implementation",
      desc: "Strict automated testing, privacy-first boundaries, and zero-downtime blue/green rollouts.",
      icon: BadgeCheck,
      badgeCls: "bg-gradient-to-br from-[#059669] to-[#0D9488] shadow-[0_6px_16px_-4px_rgba(5,150,105,0.45)]",
      target: "process",
    },
    {
      title: "Continuous Improvement",
      desc: "Active AgentOps telemetry, prompt caching, hallucination mitigation, and model fine-tuning loops.",
      icon: Orbit,
      badgeCls: "bg-gradient-to-br from-[#0F172A] to-[#C30A0F] shadow-[0_6px_16px_-4px_rgba(15,23,42,0.42)]",
      target: "contact",
    },
  ];

  const sectors = [
    {
      name: "FinTech & Banking",
      focus: "Fraud detection, risk scoring, KYC automation & financial compliance AI",
      icon: Landmark,
      image: "/images/sector-fintech.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.85]",
      tint: "linear-gradient(108deg, rgba(15,23,82,0.88) 0%, rgba(37,99,235,0.68) 48%, rgba(37,99,235,0.22) 100%)",
    },
    {
      name: "Healthcare & MedTech",
      focus: "Clinical intake agents, medical RAG knowledge bases & patient workflows",
      icon: HeartPulse,
      image: "/images/sector-healthcare.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.85]",
      tint: "linear-gradient(108deg, rgba(13,74,78,0.88) 0%, rgba(14,165,233,0.66) 48%, rgba(14,165,233,0.22) 100%)",
    },
    {
      name: "E-Commerce & Retail",
      focus: "Visual product search, dynamic pricing, personalization & demand forecasting",
      icon: ShoppingBag,
      image: "/images/sector-ecommerce.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.85]",
      tint: "linear-gradient(108deg, rgba(110,14,38,0.86) 0%, rgba(225,29,72,0.64) 48%, rgba(225,29,72,0.22) 100%)",
    },
    {
      name: "SaaS & Enterprise Tech",
      focus: "Embedded AI copilots, multi-tenant APIs & scalable web applications",
      icon: Code2,
      image: "/images/sector-saas.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.85]",
      tint: "linear-gradient(108deg, rgba(30,27,94,0.88) 0%, rgba(99,102,241,0.66) 48%, rgba(99,102,241,0.22) 100%)",
    },
    {
      name: "Logistics & Supply Chain",
      focus: "Route optimization, warehouse telemetry, fleet tracking & ERP automation",
      icon: Truck,
      image: "/images/sector-logistics.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.85]",
      tint: "linear-gradient(108deg, rgba(120,53,15,0.86) 0%, rgba(217,119,6,0.64) 48%, rgba(217,119,6,0.22) 100%)",
    },
    {
      name: "Real Estate & PropTech",
      focus: "Smart lead qualification, lease parsing & automated property valuation",
      icon: Home,
      image: "/images/sector-realestate.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.85]",
      tint: "linear-gradient(108deg, rgba(124,28,18,0.86) 0%, rgba(234,88,12,0.64) 48%, rgba(234,88,12,0.22) 100%)",
    },
    {
      name: "EdTech & Training",
      focus: "Adaptive tutoring assistants, automated grading & learning personalization",
      icon: GraduationCap,
      image: "/images/sector-edtech.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.85]",
      tint: "linear-gradient(108deg, rgba(12,74,110,0.88) 0%, rgba(59,130,246,0.66) 48%, rgba(59,130,246,0.22) 100%)",
    },
    {
      name: "Manufacturing & IoT",
      focus: "Predictive maintenance, computer-vision QA inspection & digital twins",
      icon: Factory,
      image: "/images/sector-manufacturing.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.85]",
      tint: "linear-gradient(108deg, rgba(15,41,66,0.88) 0%, rgba(37,99,235,0.64) 48%, rgba(37,99,235,0.22) 100%)",
    },
    {
      name: "Legal & Compliance",
      focus: "Contract intelligence, clause extraction, policy search & audit workflows",
      icon: Scale,
      image: "/images/sector-legal.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.85]",
      tint: "linear-gradient(108deg, rgba(49,20,74,0.88) 0%, rgba(109,40,217,0.64) 48%, rgba(109,40,217,0.22) 100%)",
    },
    {
      name: "Insurance & InsurTech",
      focus: "Claims triage automation, underwriting copilots & document extraction",
      icon: Umbrella,
      image: "/images/sector-insurance.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.85]",
      tint: "linear-gradient(108deg, rgba(12,54,92,0.88) 0%, rgba(6,182,212,0.62) 48%, rgba(6,182,212,0.22) 100%)",
    },
    {
      name: "Media & Entertainment",
      focus: "Generative content workflows, audience analytics & moderation systems",
      icon: Clapperboard,
      image: "/images/sector-media.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.9]",
      tint: "linear-gradient(108deg, rgba(76,20,96,0.88) 0%, rgba(192,38,211,0.62) 48%, rgba(192,38,211,0.22) 100%)",
    },
    {
      name: "Travel & Hospitality",
      focus: "Multilingual booking concierges, dynamic pricing & itinerary automation",
      icon: Plane,
      image: "/images/sectors-bg.jpg",
      imgOpacity: "opacity-100 contrast-[1.24] brightness-[0.96] saturate-[1.75]",
      tint: "linear-gradient(108deg, rgba(12,74,110,0.86) 0%, rgba(244,63,94,0.60) 48%, rgba(244,63,94,0.22) 100%)",
    },
    {
      name: "Energy & Climate",
      focus: "Grid load forecasting, sensor anomaly alerts & sustainability reporting",
      icon: Zap,
      image: "/images/sector-energy.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.9]",
      tint: "linear-gradient(108deg, rgba(6,78,59,0.88) 0%, rgba(16,185,129,0.62) 48%, rgba(16,185,129,0.22) 100%)",
    },
    {
      name: "Telecom & Customer Ops",
      focus: "Omnichannel voice/chat support automation, churn signals & NOC triage",
      icon: Radio,
      image: "/images/sector-telecom.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.9]",
      tint: "linear-gradient(108deg, rgba(8,51,88,0.88) 0%, rgba(14,165,233,0.64) 48%, rgba(14,165,233,0.22) 100%)",
    },
    {
      name: "Cybersecurity & Risk",
      focus: "Threat log correlation, automated incident response & anomaly detection",
      icon: Lock,
      image: "/images/sector-cybersecurity.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.9]",
      tint: "linear-gradient(108deg, rgba(15,23,52,0.90) 0%, rgba(195,10,15,0.64) 48%, rgba(195,10,15,0.22) 100%)",
    },
    {
      name: "Marketing & Growth",
      focus: "AI ad creatives, multi-channel attribution, lead scoring & programmatic SEO",
      icon: TrendingUp,
      image: "/images/sector-marketing.jpg",
      imgOpacity: "opacity-100 contrast-[1.28] brightness-[0.96] saturate-[1.85]",
      tint: "linear-gradient(108deg, rgba(127,15,32,0.88) 0%, rgba(249,115,22,0.62) 48%, rgba(249,115,22,0.22) 100%)",
    },
  ];

  const deliverySteps = [
    {
      step: "1",
      title: "Discovery & Architecture Blueprint",
      detail:
        "We map workflows, data readiness, and ROI goals into a concrete system blueprint before development begins.",
    },
    {
      step: "2",
      title: "Iterative Sprint Engineering",
      detail:
        "Dedicated AI and full-stack engineers ship weekly milestones with automated quality gates and live demos.",
    },
    {
      step: "3",
      title: "Cloud Integration & Launch",
      detail:
        "Containerized CI/CD rollouts into your cloud VPC with role-based access control and zero operational disruption.",
    },
    {
      step: "4",
      title: "Continuous Ops & Optimization",
      detail:
        "Post-launch telemetry, model evaluation, latency tuning, and ongoing cost optimization keep ROI compounding.",
    },
  ];

  return (
    <section id="about" className="py-14 md:py-16 bg-transparent relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Mission Narrative & Story */}
          <div className="lg:col-span-6 lg:-mt-5 space-y-6">
            <div className="theme-pill !normal-case tracking-normal !text-sm sm:!text-[15px] !px-4 !py-1.5 !font-heading !font-bold">
              <span>
                justdirect<span className="text-[#C30A0F]">AI</span>
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-forest tracking-tight leading-tight">
              We Didn&apos;t Wait for the Future. We Started Building It.
            </h2>

            <p className="text-base sm:text-lg text-bodyText leading-relaxed">
              JustdirectAI began with two passionate technology enthusiasts who
              met during their first year of college. United by a shared vision
              and a strong passion for innovation, they dreamed of building
              something meaningful through technology. With courage,
              determination, and belief in their ideas, they took their first
              step towards entrepreneurship by starting their own agency.
            </p>

            <p className="text-sm sm:text-base text-bodyText leading-relaxed">
              The journey brought valuable lessons, challenges, and
              opportunities to grow. Today, JustdirectAI helps businesses
              modernize operations, build intelligent products, and embrace
              emerging technologies.
            </p>

            <p className="text-sm sm:text-base text-bodyText leading-relaxed">
              But this is only the beginning. Their ambition is to transform
              JustdirectAI into a global technology company, create
              opportunities, solve real-world problems, and inspire aspiring
              entrepreneurs to take their first step. They believe every great
              journey begins with a clear vision, consistent effort, and the
              courage to turn innovative ideas into meaningful impact.
            </p>
          </div>

          {/* Right Column: 6 Engineering Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileTap={{ scale: 0.985 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  {...getClickableCardProps(() => scrollToSection(pillar.target), pillar.title)}
                  className="theme-card group p-5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
                >
                  <div
                    className={`w-11 h-11 rounded-full ${pillar.badgeCls} text-white ring-4 ring-white group-hover:scale-110 group-hover:-rotate-3 flex items-center justify-center mb-3.5 transition-all duration-300 relative z-10`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <h3 className="text-sm font-heading font-bold text-forest group-hover:text-[#C30A0F] mb-1.5 transition-colors relative z-10">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-bodyText leading-relaxed relative z-10">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Full-Width 16-Sector Coverage Box Grid */}
        <div
          id="about-sectors"
          className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F1F5FB] p-6 sm:p-8 mt-14 scroll-mt-24 space-y-6"
        >
          {/* Context-Relevant Global Enterprise Sectors Background Image */}
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <Image
              src="/images/sectors-bg.jpg"
              alt=""
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-right-bottom opacity-80"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(105deg, rgba(241, 245, 251, 0.92) 0%, rgba(241, 245, 251, 0.72) 48%, rgba(241, 245, 251, 0.42) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-300/60 pb-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#1E293B]">
                <Building2 className="w-4 h-4 text-[#C30A0F]" />
                <span>Sectors Covered</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111827] tracking-tight">
                All Sectors We Engineer AI Solutions For
              </h3>
              <p className="text-sm text-bodyText leading-relaxed">
                Our architecture adapts across regulated and high-growth verticals, tailoring domain workflows, security boundaries, and AI models to each sector.
              </p>
            </div>
            <a
              href="#contact"
              className="text-xs font-bold text-[#C30A0F] hover:text-[#9E060A] inline-flex items-center gap-1.5 shrink-0"
            >
              <span>Discuss Your Industry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sectors.map((sector, idx) => {
              const Icon = sector.icon;
              return (
                <motion.div
                  key={sector.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileTap={{ scale: 0.985 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                  {...getClickableCardProps(
                    () => scrollToSection("contact", '#contact input[type="text"]'),
                    `Explore AI solutions for ${sector.name}`
                  )}
                  className="group relative overflow-hidden rounded-2xl border border-white/25 hover:border-white/55 p-4 cursor-pointer flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
                >
                  {/* Vibrant Sector Background Image + Deep Rich Tint */}
                  <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
                    <Image
                      src={sector.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={`object-cover object-right transition-all duration-500 group-hover:scale-105 ${sector.imgOpacity}`}
                    />
                    <div
                      className="absolute inset-0 transition-opacity duration-300"
                      style={{ background: sector.tint }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(108deg, rgba(15,23,42,0.42) 0%, rgba(15,23,42,0.18) 46%, rgba(15,23,42,0) 78%)",
                      }}
                    />
                  </div>
                  <div className="space-y-2.5 relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white group-hover:bg-white group-hover:text-[#111827] group-hover:scale-105 flex items-center justify-center transition-all duration-200">
                        <Icon className="w-4 h-4" />
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-white/75 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <h4 className="text-sm font-heading font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)] transition-colors">
                      {sector.name}
                    </h4>
                    <p className="text-xs text-white/90 leading-relaxed drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)]">
                      {sector.focus}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Full-Width 4-Box End-to-End Solution Delivery Strip */}
        <div className="mt-12 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200/80 pb-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-heading font-bold uppercase tracking-[0.08em] text-[#1E293B]">
                <CheckCircle2 className="w-4 h-4 text-[#C30A0F]" />
                <span>End-to-End Execution</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#111827] tracking-tight">
                How We Deliver Every Solution
              </h3>
              <p className="text-sm text-bodyText leading-relaxed">
                From initial feasibility discovery to cloud deployment and ongoing optimization, every project runs on a transparent milestone-driven cadence.
              </p>
            </div>
            <a
              href="#process"
              className="text-xs font-bold text-[#C30A0F] hover:text-[#9E060A] inline-flex items-center gap-1.5 shrink-0"
            >
              <span>View 6-Phase Process</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {deliverySteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileTap={{ scale: 0.985 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                {...getClickableCardProps(() => scrollToSection("process"), item.title)}
                className="theme-card group p-5 cursor-pointer flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-[#C30A0F]/40"
              >
                <div className="space-y-3 relative z-10">
                  <span className="w-8 h-8 rounded-full bg-[#C30A0F] text-white text-xs font-mono font-bold inline-flex items-center justify-center shadow-sm">
                    {item.step}
                  </span>
                  <h4 className="text-sm font-heading font-bold text-[#111827] group-hover:text-[#C30A0F] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-bodyText leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
