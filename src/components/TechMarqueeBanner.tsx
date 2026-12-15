"use client";

import React from "react";

interface BrandLogoEntry {
  name: string;
  logo: React.ReactNode;
}

const AI_BRANDS_TOP: BrandLogoEntry[] = [
  {
    name: "OpenAI",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07ZM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.06v5.58a4.5 4.5 0 0 1-4.49 4.49Zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L4.04 14.04A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.85-5.84-3.37 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.68Zm2.01-3.02-.14-.08-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.24V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86l-2.02-1.17a.08.08 0 0 1-.04-.06V6.05a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.4.68v6.74Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z" />
      </svg>
    ),
  },
  {
    name: "Anthropic",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="M13.83 3.5h2.7L22 20.5h-2.74l-1.18-3.8H12.9l1.03-2.45h3.38L15.17 7.4l-2.35 7.4L10.3 20.5H7.56l6.27-17ZM7.23 3.5h2.63l4.66 12.24L13.1 19.3l-4.5-11.9L4.74 20.5H2L7.23 3.5Z" />
      </svg>
    ),
  },
  {
    name: "Google Gemini",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="M12 1.5c.45 5.45 4.95 9.95 10.5 10.5-5.55.55-10.05 5.05-10.5 10.5-.45-5.45-4.95-9.95-10.5-10.5C7.05 11.45 11.55 6.95 12 1.5Z" />
      </svg>
    ),
  },
  {
    name: "LangGraph",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <circle cx="6" cy="6" r="2.8" fill="currentColor" stroke="none" />
        <circle cx="18" cy="6" r="2.8" fill="currentColor" stroke="none" />
        <circle cx="12" cy="18" r="2.8" fill="currentColor" stroke="none" />
        <path d="M8.5 7.5 15.5 7.5M7.2 8.6 10.8 15.4M16.8 8.6 13.2 15.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "LangChain",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <path d="M10 13a4.5 4.5 0 0 0 6.4.4l2.4-2.4a4.5 4.5 0 0 0-6.4-6.4L11 6" strokeLinecap="round" />
        <path d="M14 11a4.5 4.5 0 0 0-6.4-.4L5.2 13a4.5 4.5 0 0 0 6.4 6.4L13 18" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "PyTorch",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="M17.2 6.8a7.4 7.4 0 1 1-10.4 0l4.6-4.6 1.5 1.5-4.6 4.6a5.3 5.3 0 1 0 7.4 0c.3-.3.7-.3 1 0l.5.5c.3.3.3.7 0 1ZM15.5 5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
      </svg>
    ),
  },
  {
    name: "Qdrant",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" fillRule="evenodd" clipRule="evenodd" aria-hidden="true">
        <path d="M12 2 20.66 7v10L12 22 3.34 17V7L12 2Zm0 4.4L7.15 9.2v5.6L12 17.6l4.85-2.8V9.2L12 6.4Z" />
      </svg>
    ),
  },
];

const DEV_BRANDS_BOTTOM: BrandLogoEntry[] = [
  {
    name: "Next.js",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" fillRule="evenodd" clipRule="evenodd" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 7.72 16.36L9.9 5.7A.8.8 0 0 0 8.5 6.2v11.6h1.6V9.25l8.36 10.76A10 10 0 0 0 12 2Zm3.9 5.5h-1.6v5.1l1.6 2.05V7.5Z" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" fillRule="evenodd" clipRule="evenodd" aria-hidden="true">
        <path d="M3 3h18v18H3V3Zm10.8 11.2h-2.1v6.3H9.8v-6.3H7.7v-1.6h6.1v1.6Zm4.8 4.4c0 .9-.4 1.6-1.1 2-.6.4-1.5.5-2.5.4-.8 0-1.6-.2-2.2-.5v-1.8c.6.4 1.3.7 2 .7.9 0 1.4-.3 1.4-.9 0-.4-.3-.7-1.2-1.1-1.3-.5-2.1-1.2-2.1-2.4 0-1.5 1.1-2.5 3-2.5.8 0 1.5.1 2.1.4l-.4 1.6c-.5-.2-1-.4-1.6-.4-.7 0-1.1.3-1.1.7 0 .5.4.7 1.4 1.1 1.4.6 2.3 1.3 2.3 2.7Z" />
      </svg>
    ),
  },
  {
    name: "Python",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="M11.9 2C8.7 2 8.9 3.4 8.9 3.4v1.5h3.1v.5H7.6S5.5 5.1 5.5 8.4s1.8 3.2 1.8 3.2h1.1v-1.6s-.1-1.8 1.8-1.8h3.1s1.7 0 1.7-1.7V3.7S15.3 2 11.9 2Zm-1.7 1.1a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3Z" />
        <path d="M12.1 22c3.2 0 3-1.4 3-1.4v-1.5H12v-.5h4.4s2.1.3 2.1-3-.1-3.2-1.8-3.2h-1.1V14s.1 1.8-1.8 1.8h-3.1s-1.7 0-1.7 1.7v2.8S8.7 22 12.1 22Zm1.7-1.1a.65.65 0 1 1 0-1.3.65.65 0 0 1 0-1.3Z" />
      </svg>
    ),
  },
  {
    name: "Kubernetes",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="m12 2 7.8 3.8 1.9 8.5-5.4 6.7H7.7L2.3 14.3l1.9-8.5L12 2Zm0 4.6a5.4 5.4 0 1 0 0 10.8 5.4 5.4 0 0 0 0-10.8Zm0 2.2a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4Z" />
      </svg>
    ),
  },
  {
    name: "Docker",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="M13 6h2.2v2.2H13V6Zm-2.7 0h2.2v2.2h-2.2V6Zm-2.7 2.7h2.2v2.2H7.6V8.7Zm2.7 0h2.2v2.2h-2.2V8.7Zm2.7 0h2.2v2.2H13V8.7ZM5 8.7h2.2v2.2H5V8.7Zm15.4 2.4c-.6-.4-1.7-.5-2.6-.3-.2-1.1-.8-1.9-1.7-2.4l-.4-.2-.3.4c-.5.8-.6 2.1-.1 3-.4.2-1 .4-1.8.4H2.3l-.1.7c-.2 2.4.5 4.8 2 6.4 1.5 1.6 3.7 2.4 6.5 2.4 5.9 0 10.1-2.7 12-7.6.7 0 2.3 0 3.1-1.5l.1-.3-.5-.4Z" />
      </svg>
    ),
  },
  {
    name: "Firebase",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="M5.2 17.6 7.8 3.2a.5.5 0 0 1 .93-.16l2.4 4.5-5.93 10.06Zm13.6.3-1.9-11.8a.5.5 0 0 0-.84-.27L4.7 17.9l6.75 3.8a1.2 1.2 0 0 0 1.18 0l6.17-3.8Zm-5.15-9.6-1.6-3.07a.4.4 0 0 0-.7 0L5.1 17.2l8.55-8.9Z" />
      </svg>
    ),
  },
  {
    name: "AWS",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="M19.5 16.4c-2.3 1.7-5.6 2.6-8.4 2.6-4 0-7.5-1.5-10.2-3.9-.2-.2 0-.4.2-.3 2.9 1.7 6.6 2.7 10.3 2.7 2.5 0 5.3-.5 7.9-1.6.4-.2.7.2.2.5Zm1-1.1c-.3-.4-1.9-.2-2.7-.1-.2 0-.2-.2-.1-.3 1.3-.9 3.5-.6 3.7-.3.3.3-.1 2.5-1.3 3.6-.2.2-.4.1-.3-.1.3-.7.9-2.4.7-2.8ZM8.4 10.8h1.8l.9-2.8.9 2.8h1.8l-1.9-5.8H10.3l-1.9 5.8Zm5.9 0h1.7l1-3.6 1 3.6h1.7l1.6-5.8h-1.6l-.9 3.6-.9-3.6h-1.6l-.9 3.6-.9-3.6H12.7l1.6 5.8Z" />
      </svg>
    ),
  },
  {
    name: "Terraform",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="M8.6 5.8v5.5L3.8 8.5V3l4.8 2.8Zm5.4 3.1v5.5l-4.8-2.8V6.1L14 8.9Zm5.4-3.1v5.5l-4.8 2.8V8.6l4.8-2.8Zm-5.4 9.5V21l-4.8-2.8v-5.5l4.8 2.6Z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    logo: (
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
];

interface RibbonTrackProps {
  items: BrandLogoEntry[];
  iconClass: string;
  textClass: string;
  dotClass: string;
  ariaHidden?: boolean;
}

const RibbonTrack: React.FC<RibbonTrackProps> = ({
  items,
  iconClass,
  textClass,
  dotClass,
  ariaHidden,
}) => (
  <div
    className="flex items-center gap-10 sm:gap-14 pr-10 sm:pr-14 shrink-0"
    aria-hidden={ariaHidden}
  >
    {items.map((brand) => (
      <div
        key={`${brand.name}-${ariaHidden ? "dup" : "orig"}`}
        className="group/item inline-flex items-center gap-3.5 shrink-0 cursor-default select-none"
      >
        <span
          className={`${iconClass} group-hover/item:scale-110 transition-transform duration-200 shrink-0 flex items-center`}
        >
          {brand.logo}
        </span>
        <span
          className={`text-xl sm:text-2xl font-heading font-extrabold tracking-tight ${textClass} whitespace-nowrap transition-colors duration-200`}
        >
          {brand.name}
        </span>
        <span
          className={`ml-7 sm:ml-10 w-1.5 h-1.5 rounded-full ${dotClass} shrink-0`}
          aria-hidden="true"
        />
      </div>
    ))}
  </div>
);

export const TechMarqueeBanner: React.FC = () => {
  return (
    <section
      aria-label="AI Brands and Development Stack Marquee"
      className="w-full bg-transparent py-10 sm:py-12 overflow-hidden relative"
    >
      {/* Top Tilted Ribbon (-1.2deg): Exact Site Brand Crimson (#C30A0F), Sliding Right to Left */}
      <div className="w-[108%] -ml-[4%] -rotate-[1.2deg] relative z-20 shadow-[0_10px_28px_rgba(195,10,15,0.2)]">
        <div className="marquee-group w-full bg-gradient-to-r from-[#9E060A] via-[#C30A0F] to-[#9E060A] border-y border-[#111827]/15 py-4 sm:py-5 overflow-hidden">
          <div className="animate-jd-marquee-rtl">
            <RibbonTrack
              items={AI_BRANDS_TOP}
              iconClass="text-white"
              textClass="text-white"
              dotClass="bg-white/50"
            />
            <RibbonTrack
              items={AI_BRANDS_TOP}
              iconClass="text-white"
              textClass="text-white"
              dotClass="bg-white/50"
              ariaHidden
            />
          </div>
        </div>
      </div>

      {/* Bottom Counter-Tilted Ribbon (+1.2deg): Dark Navy-Slate (#111827), Sliding Left to Right */}
      <div className="w-[108%] -ml-[4%] rotate-[1.2deg] mt-8 sm:mt-10 relative z-10">
        {/* Lower-half light slate-blue canvas locked directly behind & below the #111827 ribbon */}
        <div
          className="pointer-events-none absolute -inset-x-[10%] top-1/2 h-[320px] bg-[#ECF1F9]"
          aria-hidden="true"
        />
        <div className="marquee-group relative z-10 w-full bg-[#111827] border-y border-[#C30A0F]/60 py-4 sm:py-5 overflow-hidden shadow-[0_10px_28px_rgba(17,24,39,0.22)]">
          <div className="animate-jd-marquee-ltr">
            <RibbonTrack
              items={DEV_BRANDS_BOTTOM}
              iconClass="text-[#EF4444]"
              textClass="text-white"
              dotClass="bg-[#C30A0F]"
            />
            <RibbonTrack
              items={DEV_BRANDS_BOTTOM}
              iconClass="text-[#EF4444]"
              textClass="text-white"
              dotClass="bg-[#C30A0F]"
              ariaHidden
            />
          </div>
        </div>
      </div>
    </section>
  );
};
