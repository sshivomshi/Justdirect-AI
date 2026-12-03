"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  Send,
  CheckCircle2,
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";

interface ContactSectionProps {
  initialService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService,
}) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    industry: "Healthcare & Medical Technology",
    serviceRequired: initialService || "AI Development & Engineering",
    budget: "$25,000 — $50,000",
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Keep serviceRequired updated if user clicked a service from modal
  React.useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, serviceRequired: initialService }));
    }
  }, [initialService]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = "Full name is required";
    if (!formData.email.trim()) {
      errs.email = "Business email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please provide a valid email address";
    }
    if (!formData.companyName.trim())
      errs.companyName = "Company name is required";
    if (!formData.description.trim()) {
      errs.description = "Please describe your project or operational challenge";
    } else if (formData.description.trim().length < 15) {
      errs.description = "Please provide at least 15 characters of detail";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "inquiries"), {
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        companyName: formData.companyName.trim(),
        industry: formData.industry,
        serviceRequired: formData.serviceRequired,
        budget: formData.budget,
        description: formData.description.trim(),
        status: "new",
        source: "website_contact_form",
        createdAt: serverTimestamp(),
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error("Failed to save inquiry to Firestore:", err);
      setSubmitError(
        "Unable to submit right now. Please ensure Cloud Firestore is enabled and Security Rules allow creating inquiries, or email contact@justdirect.ai."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const industriesList = [
    "Healthcare & Medical Technology",
    "Banking & Financial Services",
    "Education & EdTech",
    "E-commerce & Retail",
    "Manufacturing & Industrial Automation",
    "Real Estate & PropTech",
    "Logistics & Supply Chain",
    "Media & Entertainment",
    "Marketing & Advertising",
    "Enterprise & Professional Services",
    "Other",
  ];

  const servicesList = [
    "AI Consulting & Strategy",
    "AI Development & Engineering",
    "Digital Product & Application Engineering",
    "Data Engineering, Cloud & DevOps",
    "AI Managed Services & Optimization",
    "AI Marketing & Growth Solutions",
    "Other",
  ];

  const budgetRanges = [
    "$10,000 — $25,000",
    "$25,000 — $50,000",
    "$50,000 — $100,000",
    "$100,000+",
  ];

  return (
    <section id="contact" className="py-14 md:py-16 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Consultation Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="theme-pill">
                <Sparkles className="w-3.5 h-3.5 text-[var(--color-emerald)]" />
                <span>Let&apos;s Connect</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-forest tracking-tight">
                Let&apos;s Build Something Intelligent.
              </h2>
              <p className="text-base text-bodyText leading-relaxed">
                Have a business challenge or an innovative idea? Tell us about
                your project and discover how Justdirect AI can help accelerate
                your digital transformation.
              </p>
            </div>

            {/* Direct Contact Points */}
            <div className="space-y-4 pt-4 border-t border-gray-200">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-gray-200 hover:border-[#0A0A0A] transition-colors">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#141416] to-[#2B090C] text-[#F87171] border border-[#C30A0F]/40 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-bodyText-muted">
                    Engineering Inquiries
                  </div>
                  <div className="text-sm font-bold text-[#111827]">
                    contact@justdirect.ai
                  </div>
                  <div className="text-xs text-bodyText mt-0.5">
                    Response time: within 24 business hours
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-gray-200 hover:border-[#0A0A0A] transition-colors">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#141416] to-[#2B090C] text-[#F87171] border border-[#C30A0F]/40 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-bodyText-muted">
                    Technical Discovery Call
                  </div>
                  <div className="text-sm font-bold text-[#111827]">
                    30-Minute Architecture Review
                  </div>
                  <div className="text-xs text-bodyText mt-0.5">
                    Direct conversation with a Principal AI Architect
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-gray-200 hover:border-[#0A0A0A] transition-colors">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#141416] to-[#2B090C] text-[#F87171] border border-[#C30A0F]/40 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-bodyText-muted">
                    Data Confidentiality
                  </div>
                  <div className="text-sm font-bold text-[#111827]">
                    Mutual NDA Available
                  </div>
                  <div className="text-xs text-bodyText mt-0.5">
                    Strict enterprise confidentiality guaranteed
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: High-Conversion Form */}
          <div className="lg:col-span-7 rounded-3xl border border-gray-200 hover:border-[#0A0A0A] transition-colors bg-white p-6 sm:p-10 shadow-card">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-primaryGreen text-white flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-heading font-extrabold text-forest">
                  Inquiry Successfully Received
                </h3>
                <p className="text-sm text-bodyText max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="font-bold text-forest">{formData.fullName}</span>.
                  Our senior engineering lead will review your requirements for{" "}
                  <span className="font-bold text-forest">{formData.companyName}</span>{" "}
                  and respond within 24 business hours to coordinate an architecture discovery call.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      fullName: "",
                      email: "",
                      companyName: "",
                      industry: "Healthcare & Medical Technology",
                      serviceRequired: "AI Development & Engineering",
                      budget: "$25,000 — $50,000",
                      description: "",
                    });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-darkEmerald text-white text-xs font-bold hover:bg-darkEmerald-hover"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-mint/60 pb-4 mb-4">
                  <h3 className="text-xl font-heading font-bold text-forest">
                    Project Inquiry Form
                  </h3>
                  <p className="text-xs text-bodyText">
                    All fields marked are reviewed directly by technical leads.
                  </p>
                </div>

                {/* Row 1: Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="e.g. Sarah Jenkins"
                      className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm text-forest placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primaryGreen ${
                        errors.fullName ? "border-red-400" : "border-mint/80"
                      }`}
                    />
                    {errors.fullName && (
                      <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="s.jenkins@company.com"
                      className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm text-forest placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primaryGreen ${
                        errors.email ? "border-red-400" : "border-mint/80"
                      }`}
                    />
                    {errors.email && (
                      <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Row 2: Company Name & Industry */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) =>
                        setFormData({ ...formData, companyName: e.target.value })
                      }
                      placeholder="Enterprise Corp"
                      className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm text-forest placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primaryGreen ${
                        errors.companyName ? "border-red-400" : "border-mint/80"
                      }`}
                    />
                    {errors.companyName && (
                      <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.companyName}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1">
                      Industry
                    </label>
                    <select
                      value={formData.industry}
                      onChange={(e) =>
                        setFormData({ ...formData, industry: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-mint/80 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-primaryGreen"
                    >
                      {industriesList.map((ind) => (
                        <option key={ind} value={ind}>
                          {ind}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3: Service Required & Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1">
                      Service Required *
                    </label>
                    <select
                      value={formData.serviceRequired}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          serviceRequired: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-mint/80 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-primaryGreen"
                    >
                      {servicesList.map((srv) => (
                        <option key={srv} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1">
                      Project Budget Range
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) =>
                        setFormData({ ...formData, budget: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-mint/80 text-sm text-forest focus:outline-none focus:ring-2 focus:ring-primaryGreen"
                    >
                      {budgetRanges.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-forest mb-1">
                    Project Description *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="Briefly describe your business challenge, desired AI capabilities, or existing technology infrastructure..."
                    className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm text-forest placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primaryGreen ${
                      errors.description ? "border-red-400" : "border-mint/80"
                    }`}
                  />
                  {errors.description && (
                    <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.description}
                    </span>
                  )}
                </div>

                {/* Submit Error Alert */}
                {submitError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-[#C30A0F] flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="theme-btn-red w-full py-4 text-sm group disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Encrypting & Routing Inquiry...
                    </span>
                  ) : (
                    <>
                      <span>Send Project Inquiry</span>
                      <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
                <div className="text-center">
                  <span className="text-[11px] text-bodyText-muted">
                    🔒 SOC2 & HIPAA compliant data policies apply. Your information is never shared.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

function ShieldCircle(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
