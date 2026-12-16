"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CorePhilosophy } from "@/components/CorePhilosophy";
import { TechMarqueeBanner } from "@/components/TechMarqueeBanner";
import { ServicesOverview } from "@/components/ServicesOverview";
import { DevelopmentProcess } from "@/components/DevelopmentProcess";
import { EngagementModels } from "@/components/EngagementModels";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ServiceDetailModal } from "@/components/ServiceDetailModal";
import { CategoryDetailModal } from "@/components/CategoryDetailModal";
import { ServiceCategory, SubService } from "@/data/servicesData";

const CHERRY_SECTION_BG =
  "linear-gradient(180deg, #FFEFF1 0%, #FCE8EB 55%, #FFEFF1 100%)";
const SLATE_BLUE_SECTION_BG =
  "linear-gradient(180deg, #F1F5FB 0%, #EBF0FA 55%, #F1F5FB 100%)";

export default function HomePage() {
  // State for subservice detail modal
  const [selectedSubservice, setSelectedSubservice] = useState<{
    service: SubService;
    category: ServiceCategory;
  } | null>(null);

  // State for category detail modal
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(
    null
  );

  // State to pre-fill inquiry form service selection
  const [inquiryService, setInquiryService] = useState<string>(
    "AI Development & Engineering"
  );

  const handleSelectSubservice = (
    service: SubService,
    category: ServiceCategory
  ) => {
    setSelectedSubservice({ service, category });
  };

  const handleSelectCategoryModal = (category: ServiceCategory) => {
    setSelectedCategory(category);
  };

  return (
    <div
      className="min-h-screen text-bodyText flex flex-col relative selection:bg-mint selection:text-forest overflow-x-hidden bg-[#FFEFF1]"
    >
      {/* Sticky Navigation Bar */}
      <Navbar onSelectSubservice={handleSelectSubservice} />

      <main className="flex-1 bg-transparent">
        {/* 1. HERO SECTION — Soft Cherry */}
        <div className="w-full" style={{ background: CHERRY_SECTION_BG }}>
          <Hero />
        </div>

        {/* 2. CORE PHILOSOPHY + TOP MARQUEE — Light Slate-Blue (#111827 tint) */}
        <div className="w-full" style={{ background: SLATE_BLUE_SECTION_BG }}>
          <CorePhilosophy />

          {/* Diagonal Ribbon Divider: bridges Light Slate-Blue above into Soft Cherry below */}
          <TechMarqueeBanner />
        </div>

        {/* 3. CORE SERVICES — Soft Cherry */}
        <div className="w-full" style={{ background: CHERRY_SECTION_BG }}>
          <ServicesOverview
            onSelectCategoryModal={handleSelectCategoryModal}
            onSelectSubservice={handleSelectSubservice}
          />
        </div>

        {/* 4. DEVELOPMENT PROCESS — Light Slate-Blue */}
        <div
          className="w-full border-t border-slate-900/[0.06]"
          style={{ background: SLATE_BLUE_SECTION_BG }}
        >
          <DevelopmentProcess />
        </div>

        {/* 5. ENGAGEMENT MODELS — Soft Cherry */}
        <div
          className="w-full border-t border-slate-900/[0.06]"
          style={{ background: CHERRY_SECTION_BG }}
        >
          <EngagementModels />
        </div>

        {/* 6. ABOUT JUSTDIRECT AI — Light Slate-Blue */}
        <div
          className="w-full border-t border-slate-900/[0.06]"
          style={{ background: SLATE_BLUE_SECTION_BG }}
        >
          <AboutSection />
        </div>

        {/* 7. CONTACT & PROJECT INQUIRY — Soft Cherry */}
        <div
          className="w-full border-t border-slate-900/[0.06]"
          style={{ background: CHERRY_SECTION_BG }}
        >
          <ContactSection initialService={inquiryService} />
        </div>
      </main>

      {/* 10. Footer */}
      <Footer />

      {/* Service Detail Modal */}
      <ServiceDetailModal
        isOpen={!!selectedSubservice}
        onClose={() => setSelectedSubservice(null)}
        service={selectedSubservice?.service || null}
        category={selectedSubservice?.category || null}
        onSelectServiceForInquiry={(serviceName) => setInquiryService(serviceName)}
      />

      {/* Category Detail Modal */}
      <CategoryDetailModal
        isOpen={!!selectedCategory}
        onClose={() => setSelectedCategory(null)}
        category={selectedCategory}
        onSelectSubservice={handleSelectSubservice}
      />
    </div>
  );
}
