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
    <div className="min-h-screen bg-white text-bodyText flex flex-col relative selection:bg-mint selection:text-forest overflow-x-hidden">
      {/* Sticky Navigation Bar */}
      <Navbar onSelectSubservice={handleSelectSubservice} />

      {/* Main Content Sections — In Exact Specified Order */}
      <main className="flex-1 bg-white">
        {/* HERO SECTION */}
        <Hero />

        {/* 1. Core Philosophy */}
        <CorePhilosophy />

        {/* Looping Right-to-Left AI & Development Stack Banner */}
        <TechMarqueeBanner />

        {/* Soft Reddish-Cherry Tinted Surface from Complete Technology Capabilities Onward */}
        <div
          className="relative"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 0px, #FFEFF1 140px, #FCE8EB 55%, #FFEFF1 100%)",
          }}
        >
          {/* 2. Our Core Services (Services Overview with 6 Divisions) */}
          <ServicesOverview
            onSelectCategoryModal={handleSelectCategoryModal}
            onSelectSubservice={handleSelectSubservice}
          />

          {/* 3. Our Development Process (6-Phase Timeline) */}
          <DevelopmentProcess />

          {/* 5. Engagement Models */}
          <EngagementModels />

          {/* 8. About Justdirect AI */}
          <AboutSection />

          {/* 9. Contact & Project Inquiry */}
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
