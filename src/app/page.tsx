"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CorePhilosophy } from "@/components/CorePhilosophy";
import { TransitionBoxesMarquee } from "@/components/TransitionBoxesMarquee";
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

// Cosine-eased 320px cross-fade gradients meeting smoothly at exact tangent-zero midpoint #F8F2F6
const HERO_CHERRY_BG =
  "linear-gradient(180deg, #FFEFF1 0%, #FCE8EB calc(100% - 160px), #FEEFF1 calc(100% - 115px), #FCF0F3 calc(100% - 70px), #FAF1F4 calc(100% - 35px), #F8F2F6 100%)";

const PHILOSOPHY_BLUE_BG =
  "linear-gradient(180deg, #F8F2F6 0px, #F6F3F8 35px, #F4F4F9 70px, #F2F5FB 115px, #F1F5FB 160px, #EBF0FA 60%, #F1F5FB 100%)";

const SERVICES_CHERRY_BG =
  "linear-gradient(180deg, #FFEFF1 0%, #FCE8EB 55%, #FFEFF1 calc(100% - 160px), #FEEFF1 calc(100% - 115px), #FCF0F3 calc(100% - 70px), #FAF1F4 calc(100% - 35px), #F8F2F6 100%)";

const BLEND_BLUE_BG =
  "linear-gradient(180deg, #F8F2F6 0px, #F6F3F8 35px, #F4F4F9 70px, #F2F5FB 115px, #F1F5FB 160px, #EBF0FA 50%, #F1F5FB calc(100% - 160px), #F2F5FB calc(100% - 115px), #F4F4F9 calc(100% - 70px), #F6F3F8 calc(100% - 35px), #F8F2F6 100%)";

const BLEND_CHERRY_BG =
  "linear-gradient(180deg, #F8F2F6 0px, #FAF1F4 35px, #FCF0F3 70px, #FEEFF1 115px, #FFEFF1 160px, #FCE8EB 50%, #FFEFF1 calc(100% - 160px), #FEEFF1 calc(100% - 115px), #FCF0F3 calc(100% - 70px), #FAF1F4 calc(100% - 35px), #F8F2F6 100%)";

const CONTACT_CHERRY_BG =
  "linear-gradient(180deg, #F8F2F6 0px, #FAF1F4 35px, #FCF0F3 70px, #FEEFF1 115px, #FFEFF1 160px, #FCE8EB 65%, #FFEFF1 100%)";

/** Zero-height atmospheric mist veil straddling section seams so edges dissolve organically in 2D. */
function SectionBlendBridge({ variant }: { variant: "cherry-to-blue" | "blue-to-cherry" }) {
  return (
    <div
      className="pointer-events-none relative h-0 w-full z-0 flex items-center justify-center overflow-visible"
      aria-hidden="true"
    >
      <div
        className="w-[min(94%,1280px)] h-52 -translate-y-0 rounded-full blur-[56px] opacity-85"
        style={{
          background:
            variant === "cherry-to-blue"
              ? "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(252,232,235,0.55) 0%, rgba(248,242,246,0.7) 52%, rgba(235,240,250,0.55) 100%)"
              : "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(235,240,250,0.55) 0%, rgba(248,242,246,0.7) 52%, rgba(252,232,235,0.55) 100%)",
        }}
      />
    </div>
  );
}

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

      <main className="flex-1 relative bg-transparent overflow-x-clip">
        {/* Continuous Light Grid & Theme Texture Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-theme-grid-light"
        />

        {/* 1. HERO SECTION — Soft Cherry */}
        <div className="w-full relative" style={{ background: HERO_CHERRY_BG }}>
          <Hero />
        </div>

        <SectionBlendBridge variant="cherry-to-blue" />

        {/* 2. MOVING CAPABILITY BOXES + CORE PHILOSOPHY + TOP MARQUEE — Light Slate-Blue */}
        <div className="w-full relative" style={{ background: PHILOSOPHY_BLUE_BG }}>
          <TransitionBoxesMarquee onSelectSubservice={handleSelectSubservice} />
          <CorePhilosophy />

          {/* Diagonal Ribbon Divider: bridges Light Slate-Blue above into Soft Cherry below */}
          <TechMarqueeBanner />
        </div>

        {/* 3. CORE SERVICES — Soft Cherry */}
        <div className="w-full relative" style={{ background: SERVICES_CHERRY_BG }}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.06 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <ServicesOverview
              onSelectCategoryModal={handleSelectCategoryModal}
              onSelectSubservice={handleSelectSubservice}
            />
          </motion.div>
        </div>

        <SectionBlendBridge variant="cherry-to-blue" />

        {/* 4. DEVELOPMENT PROCESS — Light Slate-Blue */}
        <div className="w-full relative" style={{ background: BLEND_BLUE_BG }}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <DevelopmentProcess />
          </motion.div>
        </div>

        <SectionBlendBridge variant="blue-to-cherry" />

        {/* 5. ENGAGEMENT MODELS — Soft Cherry */}
        <div className="w-full relative" style={{ background: BLEND_CHERRY_BG }}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <EngagementModels />
          </motion.div>
        </div>

        <SectionBlendBridge variant="cherry-to-blue" />

        {/* 6. ABOUT JUSTDIRECT AI — Light Slate-Blue */}
        <div className="w-full relative" style={{ background: BLEND_BLUE_BG }}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <AboutSection />
          </motion.div>
        </div>

        <SectionBlendBridge variant="blue-to-cherry" />

        {/* 7. CONTACT & PROJECT INQUIRY — Soft Cherry */}
        <div className="w-full relative" style={{ background: CONTACT_CHERRY_BG }}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <ContactSection initialService={inquiryService} />
          </motion.div>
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
