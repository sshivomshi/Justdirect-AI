"use client";

import React, { useEffect, useRef } from "react";

export function GlobalBackground() {
  const patch1Ref = useRef<HTMLDivElement | null>(null);
  const patch2Ref = useRef<HTMLDivElement | null>(null);
  const patch3Ref = useRef<HTMLDivElement | null>(null);
  const patch4Ref = useRef<HTMLDivElement | null>(null);
  const patch5Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let currentY = window.scrollY || 0;
    let targetY = currentY;

    const handleScroll = () => {
      targetY = window.scrollY || 0;
    };

    const animate = () => {
      currentY += (targetY - currentY) * 0.08;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const progress = currentY / docHeight;

      // Patch 1: Gentle top-right drift
      if (patch1Ref.current) {
        const y = -(currentY * 0.065);
        const x = Math.sin(progress * Math.PI * 2) * 40;
        const scale = 1 + Math.sin(progress * Math.PI) * 0.08;
        patch1Ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      }

      // Patch 2: Upper-left subtle counter-drift
      if (patch2Ref.current) {
        const y = -(currentY * 0.045);
        const x = Math.cos(progress * Math.PI * 2) * -45;
        const scale = 1.03 + Math.cos(progress * Math.PI) * 0.06;
        patch2Ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      }

      // Patch 3: Mid-page watercolor swell
      if (patch3Ref.current) {
        const y = -(currentY * 0.085);
        const x = Math.sin(progress * Math.PI * 2 + 1.2) * 45;
        patch3Ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.05)`;
      }

      // Patch 4: Deep green anchor parallax
      if (patch4Ref.current) {
        const y = -(currentY * 0.055);
        const x = Math.cos(progress * Math.PI * 2 + 2.4) * -35;
        patch4Ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.03)`;
      }

      // Patch 5: Center-lower atmospheric breathing
      if (patch5Ref.current) {
        const y = -(currentY * 0.05);
        const x = Math.sin(progress * Math.PI * 2 + 3.0) * 40;
        const scale = 1.04 + Math.sin(progress * Math.PI * 2) * 0.05;
        patch5Ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #F3FBF7 0%, #E7F6EE 36%, #DCF1E5 72%, #E9F7F0 100%)",
      }}
    >
      {/* 1. Luminous Pearl-to-Mint Hero Spotlight for Clean Editorial Contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 58% at 50% 0%, rgba(255, 255, 255, 0.72) 0%, rgba(236, 250, 243, 0.45) 48%, transparent 82%)",
        }}
      />

      {/* 2. Balanced Light-Green Atmospheric Depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 850px at 14% 42%, rgba(186, 242, 216, 0.28) 0%, transparent 72%), radial-gradient(circle 900px at 86% 74%, rgba(167, 243, 208, 0.30) 0%, transparent 72%)",
        }}
      />

      {/* 3. Whisper-Subtle Architectural Grid Overlay */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6, 63, 48, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 63, 48, 0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* 4. Patch 1: Top-Right Soft Botanical Mint Glow */}
      <div
        ref={patch1Ref}
        className="absolute -top-20 right-[-8%] h-[44rem] w-[44rem] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 45% 45%, rgba(110, 231, 183, 0.22), rgba(167, 243, 208, 0.16) 52%, transparent 76%)",
        }}
      />

      {/* 5. Patch 2: Upper-Left Soft Mint Wash */}
      <div
        ref={patch2Ref}
        className="absolute top-[18%] -left-24 h-[40rem] w-[40rem] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(167, 243, 208, 0.26), rgba(209, 250, 229, 0.22) 55%, transparent 78%)",
        }}
      />

      {/* 6. Patch 3: Mid-Page Gentle Sage Bloom */}
      <div
        ref={patch3Ref}
        className="absolute top-[48%] right-[4%] h-[42rem] w-[46rem] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(16, 185, 129, 0.14), rgba(186, 242, 216, 0.22) 52%, transparent 75%)",
        }}
      />

      {/* 7. Patch 4: Lower-Left Calm Sage Bloom */}
      <div
        ref={patch4Ref}
        className="absolute bottom-[-8%] left-[6%] h-[42rem] w-[42rem] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 45% 55%, rgba(167, 243, 208, 0.24), rgba(209, 250, 229, 0.20) 55%, transparent 78%)",
        }}
      />

      {/* 8. Patch 5: Center-Lower Soft Mint Atmosphere */}
      <div
        ref={patch5Ref}
        className="absolute top-[70%] right-[20%] h-[40rem] w-[40rem] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(110, 231, 183, 0.18), rgba(167, 243, 208, 0.20) 55%, transparent 76%)",
        }}
      />
    </div>
  );
}
