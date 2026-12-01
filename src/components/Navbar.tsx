"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronDown, ArrowRight, Menu, X, Sparkles } from "lucide-react";
import { MegaMenu } from "./MegaMenu";
import { SERVICE_CATEGORIES, ServiceCategory, SubService } from "@/data/servicesData";

interface NavbarProps {
  onSelectSubservice?: (service: SubService, category: ServiceCategory) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSelectSubservice }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesAccordion, setMobileServicesAccordion] = useState(false);
  const [activeMobileCategory, setActiveMobileCategory] = useState<string | null>(null);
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
    { label: "Services", href: "#services-overview", isMegaMenu: true },
    { label: "Philosophy", href: "#philosophy" },
    { label: "Solutions", href: "#solutions" },
    { label: "Industries", href: "#industries" },
    { label: "Technologies", href: "#technologies" },
    { label: "Projects", href: "#case-studies" },
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/85 backdrop-blur-md shadow-card border-b border-[#D8EDE2] py-3"
          : "bg-white/75 backdrop-blur-md border-b border-[#D8EDE2] py-4 sm:py-5"
      }`}
    >
      {/* Top Emerald Gradient Accent Line */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-brightEmerald/60 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* LEFT: JUSTDIRECT AI Logo & Name - Prominent Enterprise Sizing */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none shrink-0"
          >
            <div className="relative flex items-center h-10 sm:h-11 md:h-12 w-auto">
              <Image
                src="/logo.png"
                alt="JUSTDIRECT AI Logo"
                width={220}
                height={50}
                className="h-10 sm:h-11 md:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                priority
              />
            </div>
          </a>

          {/* CENTER: Exact Navigation Links - Clean, Centered, Symmetrical */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5">
            {navLinks.map((link) => {
              if (link.isMegaMenu) {
                return (
                  <div
                    key={link.label}
                    className="relative shrink-0"
                    onMouseEnter={() => setIsServicesOpen(true)}
                  >
                    <button
                      onClick={() => setIsServicesOpen((prev) => !prev)}
                      className={`px-2.5 2xl:px-3.5 py-2 rounded-lg text-[13px] 2xl:text-[13.5px] font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                        isServicesOpen
                          ? "text-primaryGreen bg-paleMint/70"
                          : "text-forest hover:text-primaryGreen hover:bg-lightGreen/70"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isServicesOpen ? "rotate-180 text-primaryGreen" : "text-bodyText"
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
                  className="px-2.5 2xl:px-3.5 py-2 rounded-lg text-[13px] 2xl:text-[13.5px] font-semibold whitespace-nowrap text-forest hover:text-primaryGreen hover:bg-lightGreen/70 transition-colors"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Medium Screens (lg) Compact Navigation */}
          <nav className="hidden lg:flex xl:hidden items-center gap-1">
            <button
              onClick={() => setIsServicesOpen((prev) => !prev)}
              onMouseEnter={() => setIsServicesOpen(true)}
              className="px-3 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap text-forest hover:text-primaryGreen hover:bg-lightGreen/70 flex items-center gap-1"
            >
              <span>Services</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <a href="#philosophy" className="px-3 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap text-forest hover:text-primaryGreen">
              Philosophy
            </a>
            <a href="#industries" className="px-3 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap text-forest hover:text-primaryGreen">
              Industries
            </a>
            <a href="#technologies" className="px-3 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap text-forest hover:text-primaryGreen">
              Tech
            </a>
            <a href="#about" className="px-3 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap text-forest hover:text-primaryGreen">
              About
            </a>
          </nav>

          {/* RIGHT: Primary CTA Button "LET'S BUILD TOGETHER" */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="px-4 py-2.5 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-[13px] font-bold whitespace-nowrap text-white bg-darkEmerald hover:bg-darkEmerald-hover shadow-sm hover:shadow-card hover:scale-[1.02] transition-all duration-200 flex items-center gap-2 group active:scale-95"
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

      {/* DESKTOP SERVICES MEGA MENU DROPDOWN */}
      <div onMouseLeave={() => setIsServicesOpen(false)}>
        <MegaMenu
          isOpen={isServicesOpen}
          onClose={() => setIsServicesOpen(false)}
          onSelectSubservice={onSelectSubservice}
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

            <a
              href="#philosophy"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-bold text-forest hover:bg-paleMint"
            >
              Philosophy
            </a>
            <a
              href="#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-bold text-forest hover:bg-paleMint"
            >
              Solutions
            </a>
            <a
              href="#industries"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-bold text-forest hover:bg-paleMint"
            >
              Industries
            </a>
            <a
              href="#technologies"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-bold text-forest hover:bg-paleMint"
            >
              Technologies
            </a>
            <a
              href="#case-studies"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-bold text-forest hover:bg-paleMint"
            >
              Projects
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
                className="w-full py-3 rounded-xl text-xs font-bold text-white bg-darkEmerald flex items-center justify-center gap-2 shadow-card"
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
