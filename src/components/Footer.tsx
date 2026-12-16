"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Linkedin,
  Github,
  Instagram,
  Mail,
  MapPin,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  X,
  ShieldCheck,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/servicesData";

type PolicyKey = "privacy" | "terms" | "ai-charter";

const POLICIES: Record<
  PolicyKey,
  { title: string; subtitle: string; points: string[] }
> = {
  privacy: {
    title: "Privacy Policy",
    subtitle: "Enterprise Data Confidentiality & Zero-Retention Principles",
    points: [
      "Client inquiry details submitted through Justdirect AI are used strictly for technical scoping and discovery coordination.",
      "Enterprise model pipelines are architected with strict tenant isolation and zero public model training on proprietary customer data.",
      "Systems are engineered to align with SOC2 Type II, HIPAA, and GDPR data governance controls.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    subtitle: "Engagement Governance & Intellectual Property",
    points: [
      "All custom software, model weights fine-tuned on client IP, and infrastructure templates built under statement of work remain client-owned upon delivery.",
      "Production engagements operate under mutually agreed Service Level Agreements (SLAs) and security review gates.",
      "Architecture concepts and interactive previews on this portal are provided for informational and evaluation purposes.",
    ],
  },
  "ai-charter": {
    title: "Responsible AI Charter",
    subtitle: "Deterministic Safety, Auditability & Human Oversight",
    points: [
      "We prioritize deterministic guardrails, structured validation, and human-in-the-loop escalation paths for mission-critical workflows.",
      "Every autonomous agent system includes continuous telemetry, traceability logs, and automated hallucination monitoring.",
      "Bias evaluation, explainability, and fail-safe rollback policies are built directly into our engineering lifecycle.",
    ],
  },
};

export const Footer: React.FC = () => {
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  return (
    <footer className="bg-[#0B0B0D] text-white pt-20 pb-12 border-t border-white/10 relative z-10 overflow-hidden">
      {/* Cybernetic Crimson Cityscape Background Artwork */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <Image
          src="/images/footer-bg.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-80"
        />
        {/* Balanced Cinematic Dark Vignette for Crisp White/Crimson Text Readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,7,10,0.88) 0%, rgba(8,7,10,0.62) 48%, rgba(5,5,7,0.86) 100%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Pre-Footer Banner with Subtle Sweeping Light */}
        <div className="bg-gradient-to-br from-[#121216]/85 via-[#101014]/82 to-[#22090C]/85 backdrop-blur-md rounded-2xl p-8 sm:p-10 mb-16 border border-white/15 hover:border-[#C30A0F]/50 transition-colors flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <motion.div
            animate={{ x: ["-100%", "220%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent skew-x-12 pointer-events-none"
          />
          <div className="space-y-2 text-center md:text-left relative z-10">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-red-400">
              Accelerate Your Enterprise Transformation
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
              Ready to engineer your next AI advantage?
            </h3>
            <p className="text-sm text-gray-300 max-w-xl">
              Schedule a 30-minute discovery session with our Principal AI Architects
              to evaluate technical feasibility and ROI roadmap.
            </p>
          </div>
          <a
            href="#contact"
            className="theme-btn-red px-6 py-3.5 text-sm shrink-0 group relative z-10"
          >
            <span>Let&apos;s Build Together</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/15 [text-shadow:0_1px_2px_rgba(0,0,0,0.85)]">
          {/* Brand Info (Cols 1-4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white/95 p-3 rounded-xl inline-block shadow-sm">
              <Image
                src="/logo.png"
                alt="JUSTDIRECT AI Logo"
                width={200}
                height={44}
                className="h-9 w-auto object-contain"
              />
            </div>

            <div className="text-xs font-bold uppercase tracking-wider text-mint">
              &ldquo;Intelligence Engineered. Possibilities Unlocked.&rdquo;
            </div>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Justdirect AI is an AI-first digital engineering and consulting
              company helping forward-thinking enterprises architect autonomous
              agent networks, scalable digital products, and high-throughput data platforms.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#C30A0F] hover:text-white flex items-center justify-center text-gray-300 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/sshivomshi/Justdirect-AI"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#C30A0F] hover:text-white flex items-center justify-center text-gray-300 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#C30A0F] hover:text-white flex items-center justify-center text-gray-300 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Service Divisions (Cols 5-7) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-mint">
              Service Divisions
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-200">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#services-overview"
                    className="hover:text-brightEmerald transition-colors flex items-center group"
                  >
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {cat.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation (Cols 8-9) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-mint">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-gray-200">
              <li>
                <a href="#philosophy" className="hover:text-brightEmerald transition-colors">
                  Core Philosophy
                </a>
              </li>
              <li>
                <a href="#services-overview" className="hover:text-brightEmerald transition-colors">
                  AI Solutions
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-brightEmerald transition-colors">
                  Delivery Process
                </a>
              </li>
              <li>
                <a href="#engagement" className="hover:text-brightEmerald transition-colors">
                  Engagement Models
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-brightEmerald transition-colors">
                  About Justdirect AI
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-brightEmerald transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links & Contact (Cols 10-12) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-mint">
              Corporate Headquarters
            </h4>
            <div className="space-y-3 text-xs text-gray-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brightEmerald shrink-0 mt-0.5" />
                <span>
                  Global Digital Engineering Centers • Direct Intelligence Automation
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brightEmerald shrink-0" />
                <a
                  href="mailto:contact@justdirect.ai"
                  className="hover:text-white transition-colors"
                >
                  contact@justdirect.ai
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-brightEmerald shrink-0" />
                <span>Client Discovery Line Available 24/7</span>
              </div>
            </div>

            <div className="pt-3">
              <span className="text-[11px] font-semibold text-mint/80 block mb-1">
                Security & Compliance Standards
              </span>
              <div className="flex flex-wrap gap-1.5 text-[10px] text-gray-300">
                <span className="px-2 py-0.5 rounded bg-white/10">SOC2 Type II</span>
                <span className="px-2 py-0.5 rounded bg-white/10">HIPAA Compliant</span>
                <span className="px-2 py-0.5 rounded bg-white/10">GDPR Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            © {new Date().getFullYear()} JUSTDIRECT AI. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <button
              type="button"
              onClick={() => setActivePolicy("privacy")}
              className="hover:text-brightEmerald transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy("terms")}
              className="hover:text-brightEmerald transition-colors"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy("ai-charter")}
              className="hover:text-brightEmerald transition-colors"
            >
              Responsible AI Charter
            </button>
          </div>
        </div>
      </div>

      {/* Policy Information Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white text-forest border border-[#D8EDE2] shadow-2xl p-6 sm:p-7 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D8EDE2] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-paleMint border border-mint flex items-center justify-center text-primaryGreen shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-extrabold text-forest">
                    {POLICIES[activePolicy].title}
                  </h3>
                  <p className="text-xs text-bodyText">
                    {POLICIES[activePolicy].subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="p-1.5 rounded-lg text-bodyText hover:text-forest hover:bg-paleMint transition-colors"
                aria-label="Close policy dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ul className="space-y-3 text-sm text-bodyText leading-relaxed">
              {POLICIES[activePolicy].points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primaryGreen shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="px-4 py-2 rounded-xl bg-darkEmerald text-white text-xs font-bold hover:bg-darkEmerald-hover transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
