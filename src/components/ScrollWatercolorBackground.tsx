"use client";

import React, { useEffect, useRef } from "react";

export function ScrollWatercolorBackground() {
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

      if (patch1Ref.current) {
        const y = -(currentY * 0.07);
        const x = Math.sin(progress * Math.PI * 2) * 45;
        const scale = 1 + Math.sin(progress * Math.PI) * 0.08;
        patch1Ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      }

      if (patch2Ref.current) {
        const y = -(currentY * 0.045);
        const x = Math.cos(progress * Math.PI * 2) * -55;
        const scale = 1.04 + Math.cos(progress * Math.PI) * 0.06;
        patch2Ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      }

      if (patch3Ref.current) {
        const y = -(currentY * 0.09);
        const x = Math.sin(progress * Math.PI * 2 + 1.2) * 50;
        patch3Ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.06)`;
      }

      if (patch4Ref.current) {
        const y = -(currentY * 0.06);
        const x = Math.cos(progress * Math.PI * 2 + 2.4) * -40;
        patch4Ref.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.03)`;
      }

      if (patch5Ref.current) {
        const y = -(currentY * 0.05);
        const x = Math.sin(progress * Math.PI * 2 + 3.0) * 45;
        const scale = 1.05 + Math.sin(progress * Math.PI * 2) * 0.05;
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
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F8FBF9]"
    >
      {/* Subtle architectural grid matching Justdirect AI */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(14, 58, 38, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(14, 58, 38, 0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Patch 1: Top-right emerald halo behind the lotus */}
      <div
        ref={patch1Ref}
        className="absolute -top-24 right-[-6%] h-[42rem] w-[42rem] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 40% 40%, rgba(16, 185, 129, 0.24), rgba(110, 231, 183, 0.14) 52%, transparent 74%)",
        }}
      />

      {/* Patch 2: Upper-left soft mint wash */}
      <div
        ref={patch2Ref}
        className="absolute top-[22%] -left-32 h-[38rem] w-[38rem] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 55% 45%, rgba(52, 211, 153, 0.18), rgba(209, 250, 229, 0.16) 58%, transparent 78%)",
        }}
      />

      {/* Patch 3: Mid-page center-right organic watercolor drift */}
      <div
        ref={patch3Ref}
        className="absolute top-[54%] right-[8%] h-[36rem] w-[44rem] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(16, 185, 129, 0.17), rgba(167, 243, 208, 0.12) 55%, transparent 76%)",
        }}
      />

      {/* Patch 4: Lower-left deep forest-mint anchor */}
      <div
        ref={patch4Ref}
        className="absolute bottom-[-12%] left-[10%] h-[40rem] w-[40rem] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 45% 55%, rgba(4, 120, 87, 0.14), rgba(110, 231, 183, 0.12) 58%, transparent 78%)",
        }}
      />

      {/* Patch 5: Center-subtle emerald wash */}
      <div
        ref={patch5Ref}
        className="absolute top-[75%] right-[25%] h-[40rem] w-[40rem] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(52, 211, 153, 0.16), rgba(167, 243, 208, 0.12) 55%, transparent 75%)",
        }}
      />
    </div>
  );
}
