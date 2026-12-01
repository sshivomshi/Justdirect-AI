"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Target,
  RefreshCw,
  GitBranch,
} from "lucide-react";

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      title: "Innovation-Driven Engineering",
      desc: "Pushing boundaries with autonomous multi-agent graphs and multimodal neural pipelines.",
      icon: Cpu,
    },
    {
      title: "AI-First Development",
      desc: "Integrating cognitive reasoning, semantic search, and intelligence at the core architectural level.",
      icon: Sparkles,
    },
    {
      title: "Business-Focused Solutions",
      desc: "Prioritizing measurable operational efficiency, verifiable ROI, and strategic margin expansion.",
      icon: Target,
    },
    {
      title: "Scalable Architecture",
      desc: "Cloud-native microservices, isolated multi-tenant databases, and sub-second P99 response times.",
      icon: Layers,
    },
    {
      title: "Reliable Implementation",
      desc: "Strict automated testing, SOC2-aligned privacy boundaries, and zero-downtime blue/green rollouts.",
      icon: ShieldCheck,
    },
    {
      title: "Continuous Improvement",
      desc: "Active AgentOps telemetry, prompt caching, hallucination mitigation, and model fine-tuning loops.",
      icon: RefreshCw,
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-transparent relative overflow-hidden">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Mission Narrative & Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paleMint text-darkEmerald text-xs font-bold tracking-wider uppercase border border-mint/60">
              <Sparkles className="w-3.5 h-3.5 text-primaryGreen" />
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
            <div className="p-4 rounded-xl bg-white/75 backdrop-blur-md border border-[#D8EDE2] border-l-4 border-l-primaryGreen shadow-xs">
              <div className="text-xs font-mono font-bold text-darkEmerald uppercase tracking-wider">
                Our Guiding Mandate
              </div>
              <div className="text-sm font-semibold text-forest mt-1 italic">
                &ldquo;Direct Intelligence Automation — engineering robust software
                that unlocks boundless human possibility.&rdquo;
              </div>
            </div>
          </div>

          {/* Right Column: 6 Engineering Pillars in Soft Mint Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-5 rounded-2xl bg-white/75 hover:bg-white/95 backdrop-blur-md border border-[#D8EDE2] hover:border-[#35B979] hover:shadow-card transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-paleMint flex items-center justify-center text-primaryGreen mb-3 border border-mint/60">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-heading font-bold text-forest mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-bodyText leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
