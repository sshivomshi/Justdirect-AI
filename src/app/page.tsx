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

const HERO_CHERRY_BG =
  "linear-gradient(180deg, #FFEFF1 0%, #FCE8EB 76%, #F8F2F6 100%)";
const PHILOSOPHY_BLUE_BG =
  "linear-gradient(180deg, #F8F2F6 0px, #F1F5FB 110px, #EBF0FA 55%, #F1F5FB 100%)";
const SERVICES_CHERRY_BG =
  "linear-gradient(180deg, #FFEFF1 0%, #FCE8EB 55%, #FFEFF1 calc(100% - 110px), #F8F2F6 100%)";
const BLEND_BLUE_BG =
  "linear-gradient(180deg, #F8F2F6 0px, #F1F5FB 110px, #EBF0FA 50%, #F1F5FB calc(100% - 110px), #F8F2F6 100%)";
const BLEND_CHERRY_BG =
  "linear-gradient(180deg, #F8F2F6 0px, #FFEFF1 110px, #FCE8EB 50%, #FFEFF1 calc(100% - 110px), #F8F2F6 100%)";
const CONTACT_CHERRY_BG =
  "linear-gradient(180deg, #F8F2F6 0px, #FFEFF1 110px, #FCE8EB 65%, #FFEFF1 100%)";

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
        {/* 1. HERO SECTION — Soft Cherry fading gently into #F8F2F6 */}
        <div className="w-full" style={{ background: HERO_CHERRY_BG }}>
          <Hero />
        </div>

        {/* 2. CORE PHILOSOPHY + TOP MARQUEE — #F8F2F6 fading into Light Slate-Blue */}
        <div className="w-full" style={{ background: PHILOSOPHY_BLUE_BG }}>
          <CorePhilosophy />

          {/* Diagonal Ribbon Divider: bridges Light Slate-Blue above into Soft Cherry below */}
          <TechMarqueeBanner />
        </div>

        {/* 3. CORE SERVICES — Soft Cherry fading gently into #F8F2F6 */}
        <div className="w-full" style={{ background: SERVICES_CHERRY_BG }}>
          <ServicesOverview
            onSelectCategoryModal={handleSelectCategoryModal}
            onSelectSubservice={handleSelectSubservice}
          />
        </div>

        {/* 4. DEVELOPMENT PROCESS — Light Slate-Blue blended top & bottom */}
        <div className="w-full" style={{ background: BLEND_BLUE_BG }}>
          <DevelopmentProcess />
        </div>

        {/* 5. ENGAGEMENT MODELS — Soft Cherry blended top & bottom */}
        <div className="w-full" style={{ background: BLEND_CHERRY_BG }}>
          <EngagementModels />
        </div>

        {/* 6. ABOUT JUSTDIRECT AI — Light Slate-Blue blended top & bottom */}
        <div className="w-full" style={{ background: BLEND_BLUE_BG }}>
          <AboutSection />
        </div>

        {/* 7. CONTACT & PROJECT INQUIRY — Blended into Soft Cherry */}
        <div className="w-full" style={{ background: CONTACT_CHERRY_BG }}>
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
