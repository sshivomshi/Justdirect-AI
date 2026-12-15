"use client";

import React from "react";
import { DynamicIcon } from "./DynamicIcon";

interface TechBrandIconProps {
  name: string;
  fallbackIconName?: string;
  className?: string;
}

const TECH_BRAND_SVGS: Record<string, (cls: string) => React.ReactNode> = {
  OpenAI: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07ZM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.06v5.58a4.5 4.5 0 0 1-4.49 4.49Zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L4.04 14.04A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.85-5.84-3.37 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.68Zm2.01-3.02-.14-.08-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.24V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86l-2.02-1.17a.08.08 0 0 1-.04-.06V6.05a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.4.68v6.74Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z" />
    </svg>
  ),
  "Google Gemini": (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="M12 1.5c.45 5.45 4.95 9.95 10.5 10.5-5.55.55-10.05 5.05-10.5 10.5-.45-5.45-4.95-9.95-10.5-10.5C7.05 11.45 11.55 6.95 12 1.5Z" />
    </svg>
  ),
  Claude: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="M13.83 3.5h2.7L22 20.5h-2.74l-1.18-3.8H12.9l1.03-2.45h3.38L15.17 7.4l-2.35 7.4L10.3 20.5H7.56l6.27-17ZM7.23 3.5h2.63l4.66 12.24L13.1 19.3l-4.5-11.9L4.74 20.5H2L7.23 3.5Z" />
    </svg>
  ),
  LangChain: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M10 13a4.5 4.5 0 0 0 6.4.4l2.4-2.4a4.5 4.5 0 0 0-6.4-6.4L11 6" strokeLinecap="round" />
      <path d="M14 11a4.5 4.5 0 0 0-6.4-.4L5.2 13a4.5 4.5 0 0 0 6.4 6.4L13 18" strokeLinecap="round" />
    </svg>
  ),
  LangGraph: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <circle cx="6" cy="6" r="2.7" fill="currentColor" stroke="none" />
      <circle cx="18" cy="6" r="2.7" fill="currentColor" stroke="none" />
      <circle cx="12" cy="18" r="2.7" fill="currentColor" stroke="none" />
      <path d="M8.5 7.4 15.5 7.4M7.2 8.6 10.8 15.4M16.8 8.6 13.2 15.4" strokeLinecap="round" />
    </svg>
  ),
  n8n: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="5" cy="12" r="2.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="6.5" r="2.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="17.5" r="2.3" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="2.3" fill="currentColor" stroke="none" />
      <path d="M7.2 11 10 7.7M7.2 13 10 16.3M14 7.7 16.8 11M14 16.3 16.8 13" strokeLinecap="round" />
    </svg>
  ),
  Make: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="M4.2 5.2 8.8 3.6v16.8l-4.6-1.6V5.2Zm5.9-1.2 4.4 1.2v13.6L10.1 20V4Zm5.7 1.8 4.4 2.2v8l-4.4 2.2V5.8Z" />
    </svg>
  ),
  Zapier: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="M13.2 2h-2.4v6.7L6.1 4 4.4 5.7l4.7 4.7H2.4v2.4h6.7l-4.7 4.7 1.7 1.7 4.7-4.7V21h2.4v-6.5l4.7 4.7 1.7-1.7-4.7-4.7h6.7v-2.4h-6.7l4.7-4.7L17.9 4l-4.7 4.7V2Z" />
    </svg>
  ),
  Python: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="M11.9 2C8.7 2 8.9 3.4 8.9 3.4v1.5h3.1v.5H7.6S5.5 5.1 5.5 8.4s1.8 3.2 1.8 3.2h1.1v-1.6s-.1-1.8 1.8-1.8h3.1s1.7 0 1.7-1.7V3.7S15.3 2 11.9 2Zm-1.7 1.1a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3Z" />
      <path d="M12.1 22c3.2 0 3-1.4 3-1.4v-1.5H12v-.5h4.4s2.1.3 2.1-3-.1-3.2-1.8-3.2h-1.1V14s.1 1.8-1.8 1.8h-3.1s-1.7 0-1.7 1.7v2.8S8.7 22 12.1 22Zm1.7-1.1a.65.65 0 1 1 0-1.3.65.65 0 0 1 0-1.3Z" />
    </svg>
  ),
  PyTorch: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="M17.2 6.8a7.4 7.4 0 1 1-10.4 0l4.6-4.6 1.5 1.5-4.6 4.6a5.3 5.3 0 1 0 7.4 0c.3-.3.7-.3 1 0l.5.5c.3.3.3.7 0 1ZM15.5 5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
    </svg>
  ),
  TensorFlow: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="m12.3 2.2 8.2 4.7v4.1l-4.9-2.8v2.5l2.8 1.6v3.7l-2.8-1.6v6.2l-3.3 1.9V2.2Zm-.8 0v20.3l-3.3-1.9v-8.8L3.5 14v-4.1l8-7.7Z" />
    </svg>
  ),
  "Scikit-learn": (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
      <path d="M4 17c4-8 10-10 16-9" strokeLinecap="round" />
      <circle cx="7" cy="14" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="12.5" cy="9.5" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="8.5" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="15.5" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  React: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  ),
  "Next.js": (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} fillRule="evenodd" clipRule="evenodd" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 7.72 16.36L9.9 5.7A.8.8 0 0 0 8.5 6.2v11.6h1.6V9.25l8.36 10.76A10 10 0 0 0 12 2Zm3.9 5.5h-1.6v5.1l1.6 2.05V7.5Z" />
    </svg>
  ),
  "Node.js": (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="m12 2 8.7 5v10L12 22l-8.7-5V7L12 2Zm0 2.5L5.5 8.2v7.6L12 19.5l6.5-3.7V8.2L12 4.5Zm-.7 4.2h1.6v6.6h-1.6V8.7Z" />
    </svg>
  ),
  FastAPI: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} fillRule="evenodd" clipRule="evenodd" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 4.2L7.5 13h4.2l-.7 4.8L16.5 11h-4.2l.7-4.8Z" />
    </svg>
  ),
  PostgreSQL: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <ellipse cx="12" cy="6.2" rx="7" ry="3" />
      <path d="M5 6.2v5.6c0 1.66 3.13 3 7 3s7-1.34 7-3V6.2" />
      <path d="M5 11.8v5.6c0 1.66 3.13 3 7 3s7-1.34 7-3v-5.6" />
    </svg>
  ),
  MongoDB: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="M12.4 2.4c-.3-.4-.6-.4-.8 0-3.3 4.3-4.6 7.5-4.4 10.6.2 3.1 2 5.4 4.1 6.7l.3 2.3h.8l.3-2.3c2.1-1.3 3.9-3.6 4.1-6.7.2-3.1-1.1-6.3-4.4-10.6Z" />
    </svg>
  ),
  Qdrant: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} fillRule="evenodd" clipRule="evenodd" aria-hidden="true">
      <path d="M12 2 20.66 7v10L12 22 3.34 17V7L12 2Zm0 4.4L7.15 9.2v5.6L12 17.6l4.85-2.8V9.2L12 6.4Z" />
    </svg>
  ),
  Pinecone: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
      <path d="M12 2.5 19.5 10 12 21.5 4.5 10 12 2.5Z" strokeLinejoin="round" />
      <path d="M12 6.5 16 10.5 12 16.5 8 10.5 12 6.5Z" fill="currentColor" stroke="none" />
    </svg>
  ),
  AWS: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="M19.5 16.4c-2.3 1.7-5.6 2.6-8.4 2.6-4 0-7.5-1.5-10.2-3.9-.2-.2 0-.4.2-.3 2.9 1.7 6.6 2.7 10.3 2.7 2.5 0 5.3-.5 7.9-1.6.4-.2.7.2.2.5Zm1-1.1c-.3-.4-1.9-.2-2.7-.1-.2 0-.2-.2-.1-.3 1.3-.9 3.5-.6 3.7-.3.3.3-.1 2.5-1.3 3.6-.2.2-.4.1-.3-.1.3-.7.9-2.4.7-2.8ZM8.4 10.8h1.8l.9-2.8.9 2.8h1.8l-1.9-5.8H10.3l-1.9 5.8Zm5.9 0h1.7l1-3.6 1 3.6h1.7l1.6-5.8h-1.6l-.9 3.6-.9-3.6h-1.6l-.9 3.6-.9-3.6H12.7l1.6 5.8Z" />
    </svg>
  ),
  Azure: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="M13.1 3.5 6.8 19.8H2.4l6.5-12.1 4.2-4.2Zm1.1 2.2 7.4 14.1h-9.4l4-3.1-3.7-4.5 1.7-6.5Z" />
    </svg>
  ),
  Docker: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="M13 6h2.2v2.2H13V6Zm-2.7 0h2.2v2.2h-2.2V6Zm-2.7 2.7h2.2v2.2H7.6V8.7Zm2.7 0h2.2v2.2h-2.2V8.7Zm2.7 0h2.2v2.2H13V8.7ZM5 8.7h2.2v2.2H5V8.7Zm15.4 2.4c-.6-.4-1.7-.5-2.6-.3-.2-1.1-.8-1.9-1.7-2.4l-.4-.2-.3.4c-.5.8-.6 2.1-.1 3-.4.2-1 .4-1.8.4H2.3l-.1.7c-.2 2.4.5 4.8 2 6.4 1.5 1.6 3.7 2.4 6.5 2.4 5.9 0 10.1-2.7 12-7.6.7 0 2.3 0 3.1-1.5l.1-.3-.5-.4Z" />
    </svg>
  ),
  Kubernetes: (cls) => (
    <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
      <path d="m12 2 7.8 3.8 1.9 8.5-5.4 6.7H7.7L2.3 14.3l1.9-8.5L12 2Zm0 4.6a5.4 5.4 0 1 0 0 10.8 5.4 5.4 0 0 0 0-10.8Zm0 2.2a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4Z" />
    </svg>
  ),
  MLflow: (cls) => (
    <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
      <path d="M4 16.5C6.5 9.5 10.5 6 15 6c2.6 0 4.2 1.2 5 3" strokeLinecap="round" />
      <path d="M4 16.5C7.5 18 12.5 17 17.5 11.5" strokeLinecap="round" />
      <circle cx="15.5" cy="6" r="2" fill="currentColor" stroke="none" />
      <circle cx="5" cy="16.5" r="2" fill="currentColor" stroke="none" />
    </svg>
  ),
};

export const TechBrandIcon: React.FC<TechBrandIconProps> = ({
  name,
  fallbackIconName = "Sparkles",
  className = "w-5 h-5",
}) => {
  const renderer = TECH_BRAND_SVGS[name];
  if (renderer) {
    return <>{renderer(className)}</>;
  }
  return <DynamicIcon name={fallbackIconName} className={className} strokeWidth={2.15} />;
};

const PHASE_ICON_SVGS: Record<string, (cls: string) => React.ReactNode> = {
  // 01 Discover: Precision Lens + Neural Radar Pulse
  "01": (cls) => (
    <svg viewBox="0 0 28 28" className={cls} fill="none" aria-hidden="true">
      <circle cx="12.5" cy="12.5" r="7.5" fill="rgba(195,10,15,0.12)" stroke="#C30A0F" strokeWidth="2.1" />
      <circle cx="12.5" cy="12.5" r="3" fill="#C30A0F" />
      <path d="M18.2 18.2 23.5 23.5" stroke="#111827" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M12.5 2.5v2.2M2.5 12.5h2.2M22.5 12.5h-2.2" stroke="#C30A0F" strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
    </svg>
  ),
  // 02 Strategize: Architectural Compass & Orbit Nodes
  "02": (cls) => (
    <svg viewBox="0 0 28 28" className={cls} fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="9.5" fill="rgba(195,10,15,0.1)" stroke="#111827" strokeWidth="2" />
      <path d="m17.8 10.2-2.4 5.6-5.2 2 2-5.2 5.6-2.4Z" fill="#C30A0F" stroke="#C30A0F" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="14" cy="14" r="1.4" fill="#FFFFFF" />
    </svg>
  ),
  // 03 Design: Modular Schema Grid & Vector Pen
  "03": (cls) => (
    <svg viewBox="0 0 28 28" className={cls} fill="none" aria-hidden="true">
      <rect x="4" y="4" width="8.5" height="8.5" rx="2.2" fill="rgba(195,10,15,0.14)" stroke="#C30A0F" strokeWidth="2" />
      <rect x="15.5" y="4" width="8.5" height="8.5" rx="2.2" stroke="#111827" strokeWidth="2" />
      <rect x="4" y="15.5" width="8.5" height="8.5" rx="2.2" stroke="#111827" strokeWidth="2" />
      <path d="m16 22.5 6.8-6.8 1.7 1.7-6.8 6.8-2.4.7.7-2.4Z" fill="#C30A0F" />
    </svg>
  ),
  // 04 Engineer: Dual-Tone AI Core Processor
  "04": (cls) => (
    <svg viewBox="0 0 28 28" className={cls} fill="none" aria-hidden="true">
      <rect x="7" y="7" width="14" height="14" rx="3.2" fill="rgba(195,10,15,0.12)" stroke="#111827" strokeWidth="2" />
      <rect x="10.5" y="10.5" width="7" height="7" rx="1.6" fill="#C30A0F" />
      <path d="M11 3.5V7M17 3.5V7M11 21v3.5M17 21v3.5M3.5 11H7M3.5 17H7M21 11h3.5M21 17h3.5" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  // 05 Deploy: Cloud Orbital Thruster Launch
  "05": (cls) => (
    <svg viewBox="0 0 28 28" className={cls} fill="none" aria-hidden="true">
      <path d="M14 3.5c4.2 3.2 6.2 7.4 6.2 12.2l-2.6 2.3H10.4L7.8 15.7C7.8 10.9 9.8 6.7 14 3.5Z" fill="rgba(195,10,15,0.14)" stroke="#C30A0F" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="14" cy="11.5" r="2.2" fill="#111827" />
      <path d="M10.5 21.5h7M12 24.5h4" stroke="#C30A0F" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  ),
  // 06 Optimize: High-Precision Telemetry Pulse
  "06": (cls) => (
    <svg viewBox="0 0 28 28" className={cls} fill="none" aria-hidden="true">
      <rect x="4" y="4.5" width="20" height="19" rx="4" fill="rgba(195,10,15,0.1)" stroke="#111827" strokeWidth="2" />
      <path d="M7 15.5h3.2l2.3-5.2 3.1 7.2 2.2-3.5H21" stroke="#C30A0F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="21" cy="9.5" r="1.6" fill="#C30A0F" />
    </svg>
  ),
};

export const PhaseStepIcon: React.FC<{ step: string; className?: string }> = ({
  step,
  className = "w-7 h-7",
}) => {
  const renderer = PHASE_ICON_SVGS[step];
  if (renderer) return <>{renderer(className)}</>;
  return <DynamicIcon name="Sparkles" className={className} strokeWidth={2.15} />;
};
