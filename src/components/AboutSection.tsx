"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Cpu,
  Layers,
  ShieldCheck,
  Target,
  RefreshCw,
  Building2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { getClickableCardProps, scrollToSection } from "@/lib/cardInteraction";

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      title: "Innovation-Driven Engineering",
      desc: "Pushing boundaries with autonomous multi-agent graphs and multimodal neural pipelines.",
      icon: Cpu,
      target: "services-overview",
    },
    {
      title: "AI-First Development",
      desc: "Integrating cognitive reasoning, semantic search, and intelligence at the core architectural level.",
      icon: Sparkles,
      target: "services-overview",
    },
    {
      title: "Business-Focused Solutions",
      desc: "Prioritizing measurable operational efficiency, verifiable ROI, and strategic margin expansion.",
      icon: Target,
      target: "engagement",
    },
    {
      title: "Scalable Architecture",
      desc: "Cloud-native microservices, isolated multi-tenant databases, and sub-second P99 response times.",
      icon: Layers,
      target: "process",
    },
    {
      title: "Reliable Implementation",
      desc: "Strict automated testing, SOC2-aligned privacy boundaries, and zero-downtime blue/green rollouts.",
      icon: ShieldCheck,
      target: "process",
    },
    {
      title: "Continuous Improvement",
      desc: "Active AgentOps telemetry, prompt caching, hallucination mitigation, and model fine-tuning loops.",
      icon: RefreshCw,
      target: "contact",
    },
  ];

  const sectors = [
    { name: "FinTech & Banking", focus: "Risk scoring, document AI & compliance automation" },
    { name: "Healthcare & Life Sciences", focus: "Clinical intake agents, medical RAG & workflow tools" },
    { name: "E-Commerce & Retail", focus: "Smart search, personalization & demand forecasting" },
    { name: "SaaS & Enterprise Tech", focus: "Embedded AI copilots, multi-tenant APIs & web apps" },
    { name: "Logistics & Supply Chain", focus: "Dispatch automation, ERP sync & live telemetry" },
    { name: "Real Estate & PropTech", focus: "Lead qualification, lease parsing & valuation tools" },
    { name: "EdTech & Training", focus: "Adaptive tutoring assistants & automated grading" },
    { name: "Media & Digital Growth", focus: "Creative generation, campaign intelligence & SEO" },
  ];

  const deliverySteps = [
    {
      step: "1",
      title: "Discovery & Architecture Blueprint",
      detail: "We map workflows, data readiness, and ROI goals into a concrete system blueprint before development begins.",
    },
    {
      step: "2",
      title: "Iterative Sprint Engineering",
      detail: "Dedicated AI and full-stack engineers ship weekly milestones with automated quality gates and live demos.",
    },
    {
      step: "3",
      title: "Cloud Integration & Launch",
      detail: "Containerized CI/CD rollouts into your cloud VPC with role-based access control and zero operational disruption.",
    },
    {
      step: "4",
      title: "Continuous Ops & Optimization",
      detail: "Post-launch telemetry, model evaluation, latency tuning, and ongoing cost optimization keep ROI compounding.",
    },
  ];

  return (
    <section id="about" className="py-14 md:py-16 bg-transparent relative overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Mission Narrative & Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="theme-pill">
              <Sparkles className="w-3.5 h-3.5 text-[var(--color-emerald)]" />
              <span>About JUSTDIRECT AI</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-forest tracking-tight leading-tight">
              Building the Next Generation of Intelligent Technology.
            </h2>

            <p className="text-base sm:text-lg text-bodyText leading-relaxed">
              Justdirect AI is an AI-first digital engineering company focused on
              helping businesses modernize operations, build intelligent products,
              and adopt emerging technologies.
            </p>

            <p className="text-sm sm:text-base text-bodyText leading-relaxed">
              By combining artificial intelligence with modern software
              engineering, data infrastructure, and automation, we create
              solutions designed around real business needs. Rather than treating
              AI as an add-on gimmick, we architect enterprise systems where
              intelligence and software reliability are fundamentally unified.
            </p>

            {/* Quote Pill */}
            <div className="p-4 rounded-xl bg-white border border-gray-200 hover:border-[#0A0A0A] border-l-4 border-l-[#C30A0F] shadow-xs transition-colors">
              <div className="text-xs font-mono font-bold text-[#C30A0F] uppercase tracking-wider">
                Our Guiding Mandate
              </div>
              <div className="text-sm font-semibold text-[#111827] mt-1 italic">
                &ldquo;Direct Intelligence Automation — engineering robust software
                that unlocks boundless human possibility.&rdquo;
              </div>
            </div>
          </div>

          {/* Right Column: 6 Engineering Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const sectors = [
    { name: "FinTech & Banking", focus: "Risk scoring, document AI & compliance automation" },
    { name: "Healthcare & Life Sciences", focus: "Clinical intake agents, medical RAG & workflow tools" },
    { name: "E-Commerce & Retail", focus: "Smart search, personalization & demand forecasting" },
    { name: "SaaS & Enterprise Tech", focus: "Embedded AI copilots, multi-tenant APIs & web apps" },
    { name: "Logistics & Supply Chain", focus: "Dispatch automation, ERP sync & live telemetry" },
    { name: "Real Estate & PropTech", focus: "Lead qualification, lease parsing & valuation tools" },
    { name: "EdTech & Training", focus: "Adaptive tutoring assistants & automated grading" },
    { name: "Media & Digital Growth", focus: "Creative generation, campaign intelligence & SEO" },
  ];

  const deliverySteps = [
    {
      step: "1",
      title: "Discovery & Architecture Blueprint",
      detail: "We map workflows, data readiness, and ROI goals into a concrete system blueprint before development begins.",
    },
    {
      step: "2",
      title: "Iterative Sprint Engineering",
      detail: "Dedicated AI and full-stack engineers ship weekly milestones with automated quality gates and live demos.",
    },
    {
      step: "3",
      title: "Cloud Integration & Launch",
      detail: "Containerized CI/CD rollouts into your cloud VPC with role-based access control and zero operational disruption.",
    },
    {
      step: "4",
      title: "Continuous Ops & Optimization",
      detail: "Post-launch telemetry, model evaluation, latency tuning, and ongoing cost optimization keep ROI compounding.",
    },
  ];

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
                  <div className="w-10 h-10 rounded-xl theme-icon-badge theme-icon-badge-hover group-hover:scale-105 flex items-center justify-center mb-3 transition-all duration-300 relative z-10">
                    <Icon className="w-5 h-5" />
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

        {/* Sectors We Cover & How We Deliver Solutions */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Sectors Coverage Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 theme-card p-6 sm:p-7 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl theme-icon-badge flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#C30A0F]">
                      8 Core Sectors Covered
                    </div>
                    <h3 className="text-lg font-heading font-extrabold text-[#111827]">
                      Industries We Engineer Solutions For
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-bodyText leading-relaxed">
                Our architecture adapts across regulated and high-velocity verticals, tailoring domain workflows, security boundaries, and AI models to each sector.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {sectors.map((sector) => (
                  <div
                    key={sector.name}
                    className="p-3 rounded-xl bg-gray-50/90 border border-gray-200/90 hover:border-[#0A0A0A] hover:bg-white transition-colors"
                  >
                    <div className="text-xs font-bold text-[#111827]">{sector.name}</div>
                    <div className="text-[11px] text-bodyText mt-0.5 leading-snug">
                      {sector.focus}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#374151]">
                Custom vertical workflows supported
              </span>
              <a
                href="#contact"
                className="text-xs font-bold text-[#C30A0F] hover:text-[#9E060A] inline-flex items-center gap-1"
              >
                <span>Discuss Your Sector</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* How We Deliver Solutions Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-6 theme-card p-6 sm:p-7 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl theme-icon-badge flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#C30A0F]">
                    End-to-End Execution
                  </div>
                  <h3 className="text-lg font-heading font-extrabold text-[#111827]">
                    How We Deliver Your Solution
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-bodyText leading-relaxed">
                From initial feasibility discovery to production deployment and post-launch AgentOps, every solution follows a predictable, milestone-driven delivery cadence.
              </p>

              <div className="space-y-2.5 pt-1">
                {deliverySteps.map((item) => (
                  <div
                    key={item.step}
                    className="p-3 rounded-xl bg-gray-50/90 border border-gray-200/90 hover:border-[#0A0A0A] hover:bg-white transition-colors flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#C30A0F] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[#111827]">{item.title}</div>
                      <div className="text-[11px] text-bodyText mt-0.5 leading-snug">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#374151]">
                6-phase transparent engineering lifecycle
              </span>
              <a
                href="#process"
                className="text-xs font-bold text-[#C30A0F] hover:text-[#9E060A] inline-flex items-center gap-1"
              >
                <span>View Full Process</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
