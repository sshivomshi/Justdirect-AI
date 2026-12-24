"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronDown, ArrowRight, Menu, X, Sparkles, Cpu } from "lucide-react";
import { MegaMenu } from "./MegaMenu";
import { TechMegaMenu } from "./TechMegaMenu";
import { SERVICE_CATEGORIES, ServiceCategory, SubService } from "@/data/servicesData";
import { TECH_CATEGORIES } from "@/data/techStackData";

interface NavbarProps {
  onSelectSubservice?: (service: SubService, category: ServiceCategory) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSelectSubservice }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isTechOpen, setIsTechOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesAccordion, setMobileServicesAccordion] = useState(false);
  const [activeMobileCategory, setActiveMobileCategory] = useState<string | null>(null);
  const [mobileTechAccordion, setMobileTechAccordion] = useState(false);
  const [activeMobileTechCategory, setActiveMobileTechCategory] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Services", href: "#services-overview", megaType: "services" as const },
    { label: "Philosophy", href: "#philosophy" },
    { label: "Solutions", href: "#services-overview" },
    { label: "Technologies", href: "#technologies", megaType: "technologies" as const },
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_8px_28px_rgba(17,24,39,0.09)] border-b border-gray-200/90 py-2.5"
          : "bg-white/95 backdrop-blur-md shadow-[0_4px_18px_-4px_rgba(17,24,39,0.07)] border-b border-gray-200/80 py-3.5 sm:py-4"
      }`}
    >
      {/* Top Crimson Accent Line */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C30A0F]/60 to-transparent pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* LEFT: JUSTDIRECT AI Logo & Name - Prominent Enterprise Sizing */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none shrink-0"
          >
            <div className="relative flex items-center h-6 sm:h-7 w-auto">
              <Image
                src="/logo.png"
                alt="JUSTDIRECT AI Logo"
                width={140}
                height={28}
                className="h-6 sm:h-7 w-auto object-contain mix-blend-multiply origin-center transition-transform duration-300 ease-out group-hover:scale-125"
                priority
              />
            </div>
          </a>

          {/* CENTER: Exact Navigation Links - Clean, Centered, Symmetrical */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5">
            {navLinks.map((link) => {
              if (link.megaType === "services") {
                return (
                  <div
                    key={link.label}
                    className="relative shrink-0"
                    onMouseEnter={() => {
                      setIsServicesOpen(true);
                      setIsTechOpen(false);
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setIsServicesOpen((prev) => !prev);
                        setIsTechOpen(false);
                      }}
                      className={`px-2.5 2xl:px-3.5 py-2 rounded-lg text-[13px] 2xl:text-[13.5px] font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                        isServicesOpen
                          ? "text-[#C30A0F] bg-red-50"
                          : "text-[#111827] hover:text-[#C30A0F] hover:bg-red-50/60"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isServicesOpen ? "rotate-180 text-[#C30A0F]" : "text-bodyText"
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              if (link.megaType === "technologies") {
                return (
                  <div
                    key={link.label}
                    className="relative shrink-0"
                    onMouseEnter={() => {
                      setIsTechOpen(true);
                      setIsServicesOpen(false);
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setIsTechOpen((prev) => !prev);
                        setIsServicesOpen(false);
                      }}
                      className={`px-2.5 2xl:px-3.5 py-2 rounded-lg text-[13px] 2xl:text-[13.5px] font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                        isTechOpen
                          ? "text-[#C30A0F] bg-red-50"
                          : "text-[#111827] hover:text-[#C30A0F] hover:bg-red-50/60"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isTechOpen ? "rotate-180 text-[#C30A0F]" : "text-bodyText"
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onMouseEnter={() => {
                    setIsServicesOpen(false);
                    setIsTechOpen(false);
                  }}
                  className="px-2.5 2xl:px-3.5 py-2 rounded-lg text-[13px] 2xl:text-[13.5px] font-semibold whitespace-nowrap text-[#111827] hover:text-[#C30A0F] hover:bg-red-50/60 transition-colors"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Medium Screens (lg) Compact Navigation */}
          <nav className="hidden lg:flex xl:hidden items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setIsServicesOpen((prev) => !prev);
                setIsTechOpen(false);
              }}
              onMouseEnter={() => {
                setIsServicesOpen(true);
                setIsTechOpen(false);
              }}
              className={`px-3 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap flex items-center gap-1 ${
                isServicesOpen ? "text-[#C30A0F] bg-red-50" : "text-[#111827] hover:text-[#C30A0F] hover:bg-red-50/60"
              }`}
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isServicesOpen ? "rotate-180 text-[#C30A0F]" : ""}`} />
            </button>
            <a href="#philosophy" className="px-3 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap text-[#111827] hover:text-[#C30A0F]">
              Philosophy
            </a>
            <a href="#services-overview" className="px-3 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap text-[#111827] hover:text-[#C30A0F]">
              Solutions
            </a>
            <button
              type="button"
              onClick={() => {
                setIsTechOpen((prev) => !prev);
                setIsServicesOpen(false);
              }}
              onMouseEnter={() => {
                setIsTechOpen(true);
                setIsServicesOpen(false);
              }}
              className={`px-3 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap flex items-center gap-1 ${
                isTechOpen ? "text-[#C30A0F] bg-red-50" : "text-[#111827] hover:text-[#C30A0F] hover:bg-red-50/60"
              }`}
            >
              <span>Technologies</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isTechOpen ? "rotate-180 text-[#C30A0F]" : ""}`} />
            </button>
            <a href="#about" className="px-3 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap text-[#111827] hover:text-[#C30A0F]">
              About
            </a>
          </nav>

          {/* RIGHT: Primary CTA Button "LET'S BUILD TOGETHER" */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="theme-btn-red px-4 py-2.5 sm:px-5 sm:py-2.5 text-xs sm:text-[13px] whitespace-nowrap group"
            >
              <span>LET&apos;S BUILD TOGETHER</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-lg text-forest hover:bg-lightGreen focus:outline-none"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP SERVICES & TECHNOLOGIES MEGA MENU DROPDOWNS */}
      <div onMouseLeave={() => setIsServicesOpen(false)}>
        <MegaMenu
          isOpen={isServicesOpen}
          onClose={() => setIsServicesOpen(false)}
          onSelectSubservice={onSelectSubservice}
        />
      </div>

      <div onMouseLeave={() => setIsTechOpen(false)}>
        <TechMegaMenu
          isOpen={isTechOpen}
          onClose={() => setIsTechOpen(false)}
        />
      </div>

      {/* MOBILE RESPONSIVE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-mint/60 px-4 pt-3 pb-6 shadow-xl max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col space-y-2">
            <a
              href="#"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-bold text-forest hover:bg-paleMint"
            >
              Home
            </a>

            {/* Mobile Services Accordion */}
            <div className="border border-mint/60 rounded-xl overflow-hidden bg-lightGreen/30">
              <button
                onClick={() => setMobileServicesAccordion((prev) => !prev)}
                className="w-full px-3 py-2.5 flex items-center justify-between text-sm font-bold text-forest bg-paleMint/50"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primaryGreen" />
                  Services (6 Divisions)
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileServicesAccordion ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileServicesAccordion && (
                <div className="p-3 space-y-2 bg-white">
                  {SERVICE_CATEGORIES.map((cat) => (
                    <div key={cat.id} className="border-b border-gray-100 pb-2">
                      <button
                        onClick={() =>
                          setActiveMobileCategory(
                            activeMobileCategory === cat.id ? null : cat.id
                          )
                        }
                        className="w-full flex items-center justify-between text-xs font-bold text-forest py-1"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-primaryGreen" />
                          {cat.title}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            activeMobileCategory === cat.id ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {activeMobileCategory === cat.id && (
                        <div className="pl-3 pt-1 space-y-1">
                          {cat.subservices.map((sub) => (
                            <button
                              key={sub.id}
                              onClick={() => {
                                if (onSelectSubservice) {
                                  onSelectSubservice(sub, cat);
                                }
                                setMobileMenuOpen(false);
                              }}
                              className="w-full text-left py-1 text-[11px] text-bodyText hover:text-primaryGreen flex items-center gap-1"
                            >
                              <span className="text-primaryGreen">›</span>
                              <span>{sub.title}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Technologies Accordion */}
            <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50/60">
              <button
                type="button"
                onClick={() => setMobileTechAccordion((prev) => !prev)}
                className="w-full px-3 py-2.5 flex items-center justify-between text-sm font-bold text-[#111827] bg-red-50/70"
              >
                <span className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#C30A0F]" />
                  Technologies ({TECH_CATEGORIES.length} Stacks)
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileTechAccordion ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileTechAccordion && (
                <div className="p-3 space-y-2 bg-white">
                  {TECH_CATEGORIES.map((cat) => (
                    <div key={cat.id} className="border-b border-gray-100 pb-2 last:border-b-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveMobileTechCategory(
                            activeMobileTechCategory === cat.id ? null : cat.id
                          )
                        }
                        className="w-full flex items-center justify-between text-xs font-bold text-[#111827] py-1"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C30A0F]" />
                          {cat.name}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform ${
                            activeMobileTechCategory === cat.id ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {activeMobileTechCategory === cat.id && (
                        <div className="pl-3 pt-1 flex flex-wrap gap-1.5">
                          {cat.items.map((item) => (
                            <span
                              key={item.name}
                              className="px-2 py-0.5 rounded bg-red-50 border border-red-200 text-[11px] font-semibold text-[#111827]"
                            >
                              {item.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#philosophy"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-bold text-forest hover:bg-paleMint"
            >
              Philosophy
            </a>
            <a
              href="#services-overview"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-bold text-forest hover:bg-paleMint"
            >
              Solutions
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-bold text-forest hover:bg-paleMint"
            >
              About Us
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-bold text-forest hover:bg-paleMint"
            >
              Contact
            </a>

            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="theme-btn-red w-full py-3 text-xs"
              >
                <span>START A PROJECT</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
