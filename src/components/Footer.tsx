"use client";

import React, { useState } from "react";
import Image from "next/image";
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
    <footer className="bg-forest text-white pt-20 pb-12 border-t border-forest-light relative overflow-hidden">
      {/* Subtle Circuit Lighting Overlay */}
      <div className="absolute inset-0 bg-tech-grid opacity-10 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brightEmerald/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Pre-Footer Banner */}
        <div className="bg-darkEmerald/80 rounded-2xl p-8 sm:p-10 mb-16 border border-mint/20 backdrop-blur-sm flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-mint">
              Accelerate Your Enterprise Transformation
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
              Ready to engineer your next AI advantage?
            </h3>
            <p className="text-sm text-lightGreen/80 max-w-xl">
              Schedule a 30-minute discovery session with our Principal AI Architects
              to evaluate technical feasibility and ROI roadmap.
            </p>
          </div>
          <a
            href="#contact"
            className="px-6 py-3.5 rounded-xl bg-brightEmerald hover:bg-brightEmerald/90 text-forest font-bold text-sm shadow-md transition-all flex items-center gap-2 shrink-0 group active:scale-95"
          >
            <span>Let&apos;s Build Together</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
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
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brightEmerald hover:text-forest flex items-center justify-center text-gray-300 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/sshivomshi/Justdirect-AI"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brightEmerald hover:text-forest flex items-center justify-center text-gray-300 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-brightEmerald hover:text-forest flex items-center justify-center text-gray-300 transition-colors"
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
            <ul className="space-y-2.5 text-xs text-gray-300">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#services-overview"
                    className="hover:text-brightEmerald transition-colors flex items-center gap-2 group"
                  >
                    <span className="text-[10px] font-mono text-mint/70">
                      {cat.number}
                    </span>
                    <span className="group-hover:translate-x-0.5 transition-transform">
                      {cat.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries (Cols 8-9) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-mint">
              Industries
            </h4>
            <ul className="space-y-2 text-xs text-gray-300">
              <li>
                <a href="#industries" className="hover:text-brightEmerald transition-colors">
                  Healthcare & Medical
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-brightEmerald transition-colors">
                  Banking & Financial
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-brightEmerald transition-colors">
                  EdTech & Learning
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-brightEmerald transition-colors">
                  E-Commerce & Retail
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-brightEmerald transition-colors">
                  Manufacturing & Vision
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-brightEmerald transition-colors">
                  Real Estate & PropTech
                </a>
              </li>
              <li>
                <a href="#industries" className="hover:text-brightEmerald transition-colors">
                  Logistics & Cargo
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links & Contact (Cols 10-12) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-mint">
              Corporate Headquarters
            </h4>
            <div className="space-y-3 text-xs text-gray-300">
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
