import type React from "react";

/**
 * Smoothly scrolls to a target section element and optionally focuses an input inside it.
 */
export function scrollToSection(sectionId: string, focusSelector?: string): void {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
  }
  if (focusSelector) {
    window.setTimeout(() => {
      document.querySelector<HTMLElement>(focusSelector)?.focus();
    }, 350);
  }
}

/**
 * Builds consistent mouse + keyboard accessibility props for interactive card containers.
 */
export function getClickableCardProps(onActivate: () => void, ariaLabel: string) {
  return {
    role: "button" as const,
    tabIndex: 0,
    "aria-label": ariaLabel,
    onClick: onActivate,
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onActivate();
      }
    },
  };
}
