"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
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
        {/* Top Pre-Footer Plain Text CTA Row */}
        <div className="pb-12 mb-14 border-b border-white/15 flex flex-col md:flex-row items-center justify-between gap-6 [text-shadow:0_1px_2px_rgba(0,0,0,0.85)]">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-sm font-heading font-bold uppercase tracking-[0.08em] text-red-400">
              Accelerate Your Enterprise Transformation
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
              Ready to engineer your next AI advantage?
            </h3>
            <p className="text-sm text-gray-200 max-w-xl">
              Schedule a 30-minute discovery session with our Principal AI Architects
              to evaluate technical feasibility and ROI roadmap.
            </p>
          </div>
          <a
            href="#contact"
            className="theme-btn-red px-6 py-3.5 text-sm shrink-0 group"
          >
            <span>Let&apos;s Build Together</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/15 [text-shadow:0_1px_2px_rgba(0,0,0,0.85)]">
          {/* Brand Info (Cols 1-4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white/95 px-3.5 py-2.5 rounded-xl inline-block shadow-sm">
              <Image
                src="/images/footer-logo.png"
                alt="JUSTDIRECT AI — Direct Intelligence Automation"
                width={230}
                height={52}
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </div>

            <div className="text-xs font-bold uppercase tracking-wider text-mint">
              &ldquo;Intelligence Engineered. Possibilities Unlocked.&rdquo;
            </div>

            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
              Justdirect AI is an AI-first digital engineering and consulting
              company helping forward-thinking enterprises architect autonomous
              agent networks, scalable digital products, and high-throughput data platforms.
            </p>

            {/* Uniform White-Box Platform-Colored Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white hover:bg-gray-50 text-[#0A66C2] border border-gray-100 flex items-center justify-center shadow-sm hover:-translate-y-0.5 transition-all"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
              <a
                href="https://github.com/sshivomshi/Justdirect-AI"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white hover:bg-gray-50 text-[#181717] border border-gray-100 flex items-center justify-center shadow-sm hover:-translate-y-0.5 transition-all"
                aria-label="GitHub"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white hover:bg-gray-50 border border-gray-100 flex items-center justify-center shadow-sm hover:-translate-y-0.5 transition-all"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none" stroke="url(#footer-ig-grad)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <defs>
                    <linearGradient id="footer-ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F58529" />
                      <stop offset="50%" stopColor="#DD2A7B" />
                      <stop offset="100%" stopColor="#515BD4" />
                    </linearGradient>
                  </defs>
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://slack.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white hover:bg-gray-50 border border-gray-100 flex items-center justify-center shadow-sm hover:-translate-y-0.5 transition-all"
                aria-label="Slack"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
                  <path fill="#E01E5A" d="M6 15a2 2 0 1 1-2-2h2v2Zm1 0a2 2 0 0 1 4 0v5a2 2 0 1 1-4 0v-5Z" />
                  <path fill="#36C5F0" d="M9 6a2 2 0 1 1 2-2v2H9Zm0 1a2 2 0 0 1 0 4H4a2 2 0 1 1 0-4h5Z" />
                  <path fill="#2EB67D" d="M18 9a2 2 0 1 1 2 2h-2V9Zm-1 0a2 2 0 0 1-4 0V4a2 2 0 1 1 4 0v5Z" />
                  <path fill="#ECB22E" d="M15 18a2 2 0 1 1-2 2v-2h2Zm0-1a2 2 0 0 1 0-4h5a2 2 0 1 1 0 4h-5Z" />
                </svg>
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
