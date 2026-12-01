# JUSTDIRECT AI — DESIGN SYSTEM & ARCHITECTURE SPECIFICATION
> **Document Version:** 1.0.0  
> **Target Framework:** Next.js 14+ / React 18 / Tailwind CSS / Framer Motion  
> **Brand Essence:** Organic Tech • Autonomous Intelligence • Clean Light-Green Aesthetic  

---

## 1. Executive Summary & Design Philosophy

**JUSTDIRECT AI** blends biological organic intelligence with deterministic software engineering. The visual identity reflects this duality:
- **Organic Harmony:** Light mint and sage greens, soft watercolor ink diffusion, and gentle natural radial lighting.
- **Mission-Critical Precision:** Clean architectural 48px tech grids, sharp typography, high-contrast dark forest green headings, and micro-interactions with hardware-accelerated responsiveness.
- **Frosted Glassmorphism:** Translucent white cards (`bg-white/80` to `bg-white/85`) with `backdrop-filter: blur(14px)` floating seamlessly on a soothing light-green canvas.

---

## 2. Color Palette & CSS Variables

All color tokens are centralized in `src/styles/theme.css` and mapped to Tailwind in `tailwind.config.js`.

### 2.1 Core Brand Colors
| Token | Variable | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| **Mint Green** | `--color-mint` | `#EFFFF7` | Soft background badges, active tab fills, hover highlights |
| **Sage Green** | `--color-sage` | `#D0F0E0` | Secondary borders, scrollbars, diffuse light accents |
| **Emerald Green** | `--color-emerald` | `#079568` | Primary CTA hover, active icons, status pulses, focus rings |
| **Deep Forest Green** | `--color-deep-green` | `#063F30` | Primary buttons, primary headings, dark brand elements |

### 2.2 Canvas & Surfaces
| Token | Variable | Value | Description |
| :--- | :--- | :--- | :--- |
| **Main Canvas** | `--background-main` | `#E5F6EE` | Unified soft light-green baseline |
| **Canvas Gradient** | `--background-gradient` | `linear-gradient(180deg, #EDFAF3 0%, #E2F6EC 45%, #D8F2E4 85%, #E4F6ED 100%)` | Global fixed light-green vertical gradient |
| **Primary Text** | `--text-primary` | `#0E3A26` | Deep forest green high-contrast body & headings |
| **Secondary Text** | `--text-secondary` | `#4A6357` | Readable slate-green secondary body copy |
| **Muted Text** | `--text-muted` | `#83998F` | Captions, metadata, and timestamps |

### 2.3 Borders & Dividers
| Token | Variable | Value | Description |
| :--- | :--- | :--- | :--- |
| **Standard Border** | `--border-color` | `rgba(7, 149, 104, 0.15)` | Subtle green hairline borders |
| **Subtle Border** | `--border-subtle` | `rgba(7, 149, 104, 0.08)` | Inner card separators and timeline rails |
| **Card Border** | `--border-card` | `rgba(7, 149, 104, 0.16)` | Perimeter border for frosted glass cards |

### 2.4 Translucent Glassmorphism Tokens
```css
--glass-bg: rgba(255, 255, 255, 0.82);
--glass-bg-hover: rgba(255, 255, 255, 0.94);
--glass-border: rgba(7, 149, 104, 0.18);
--glass-border-hover: rgba(7, 149, 104, 0.40);
--glass-blur: blur(14px);
```

---

## 3. Typography Hierarchy

The typography pairs technical precision with editorial elegance:
- **Headings & Display:** `Sora`, sans-serif (Bold, Extrabold, tracking `-0.02em`)
- **Body & Interface:** `Manrope` / `Inter`, sans-serif (Regular, Medium, Semibold)
- **Code & Telemetry:** `JetBrains Mono` / Monospace (Uppercase, letter-spacing `0.05em`)

### Type Scale
| Level | Font Family | Size (Desktop / Mobile) | Weight | Leading | Color |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display** | `Sora` | `60px / 36px` | 800 (Extrabold) | `1.12` | `#063F30` / `#079568` |
| **Section Title** | `Sora` | `44px / 30px` | 800 (Extrabold) | `1.16` | `#063F30` |
| **Card Heading** | `Sora` | `20px / 18px` | 700 (Bold) | `1.30` | `#0E3A26` |
| **Body Large** | `Manrope` | `18px / 16px` | 400 (Regular) | `1.65` | `#4A6357` |
| **Body Regular** | `Manrope` | `15px / 14px` | 400 (Regular) | `1.60` | `#4A6357` |
| **Pill / Badge** | `Manrope` | `12px / 11px` | 700 (Bold) | `1.00` | `#0E3A26` |
| **Telemetry / Tag** | Monospace | `11px / 10px` | 600 (Semibold) | `1.00` | `#079568` |

---

## 4. Spacing, Radii & Elevations

### 4.1 Corner Radii
- **Cards & Modals:** `20px` (`--card-radius`)
- **Buttons & Large Badges:** `12px` (`--button-radius`)
- **Inputs & Form Elements:** `12px` (`--input-radius`)
- **Pills & Round Status Elements:** `9999px` (`--pill-radius`)

### 4.2 Elevation Shadows
```css
--shadow-subtle: 0 4px 16px -2px rgba(6, 63, 48, 0.05);
--shadow-card: 0 10px 30px -8px rgba(6, 63, 48, 0.08);
--shadow-card-hover: 0 20px 42px -10px rgba(7, 149, 104, 0.20);
--shadow-emerald-glow: 0 0 24px rgba(7, 149, 104, 0.25);
```

---

## 5. Global Background & Atmosphere Architecture

The background is centralized into a single reusable component: `src/components/GlobalBackground.tsx` mounted inside `src/app/layout.tsx`.

```
┌─────────────────────────────────────────────────────────────┐
│ 1. Fixed Light-Green Vertical Canvas (#EDFAF3 → #D7F2E3)    │
│    ├─ Top Ambient Mint Wash (radial-gradient)               │
│    ├─ Subtle 48px Circuit Grid Overlay (opacity: 30%)       │
│    └─ 5 Layered GPU Parallax Watercolor Patches:            │
│         • Patch 1: Top-Right Soft Mint Drift (0.065x)       │
│         • Patch 2: Upper-Left Mint Wash (-0.045x)           │
│         • Patch 3: Mid-Page Gentle Sage Bloom (0.085x)      │
│         • Patch 4: Lower-Left Calm Sage Anchor (-0.055x)    │
│         • Patch 5: Center-Lower Mint Atmosphere (0.050x)    │
└─────────────────────────────────────────────────────────────┘
```

### Motion & Performance Rules
1. **GPU Transformations Only:** Uses hardware-accelerated `translate3d(x, y, 0) scale(...)` calculated via a `requestAnimationFrame` lerp loop (`currentY += (targetY - currentY) * 0.08`).
2. **Fixed Viewport Execution:** `position: fixed; inset: 0; pointer-events: none; -z-10; overflow: hidden`.
3. **Accessibility:** Strictly bypasses scroll animations when `prefers-reduced-motion: reduce` is detected.

---

## 6. Component Specifications

### 6.1 Navigation Bar & Services Mega Menu (`Navbar.tsx` & `MegaMenu.tsx`)
- **Navbar:** Sticky translucent frosted bar (`bg-white/80 backdrop-blur-md`) with top hairline emerald gradient accent.
- **Mega Menu:** Centered via `fixed inset-x-0 top-[76px] sm:top-[84px] z-50 flex justify-center px-4 max-w-5xl`.
  - **Left Column (40%):** 6 Enterprise Service Divisions with numeric mono badges and dynamic icons.
  - **Right Column (60%):** Interactive subservice cards with hover highlights and instant modal triggers.

### 6.2 Hero Section (`Hero.tsx` & `HeroVideo.tsx`)
- **Layout:** Balanced 2-column grid (`w-full lg:w-[48%]` text + `w-full lg:w-[52%]` video).
- **Lotus Centerpiece:** Cybernetic glowing lotus loop (`/videos/justdirect_lotus_seamless_10s.mp4`) with a feathered radial gradient alpha mask:
  ```css
  mask-image: radial-gradient(ellipse 50% 50% at 50% 50%, black 68%, rgba(0,0,0,0.88) 78%, rgba(0,0,0,0.35) 90%, transparent 98%);
  ```
- **CTAs:** Primary Deep Green button (`theme-btn-primary`) paired with Secondary Frosted Mint button (`theme-btn-secondary`).

### 6.3 Core Philosophy Section (`CorePhilosophy.tsx`)
- **Header:** Horizontally centered headline (*"Technology That Moves Businesses Forward."*) with pill badge and 4 architecture verification badges.
- **Background Motion:** Subtle dual rotating SVG radar halo rings driven by scroll progress.
- **Card Grid:** 3 frosted glass cards (`Autonomous Intelligence`, `Mission-Critical Engineering`, `Scalable Transformation`) with `20px` border-radius and top emerald glow on hover.

### 6.4 Services Overview Matrix (`ServicesOverview.tsx`)
- 6 interactive cards showcasing custom mini-diagrams (Strategy Blueprint, Robotics Brain, Cloud Pipeline, Architecture Dashboard, Optimization Engine, and Growth Engine).
- Direct access to the complete 48-service catalog via interactive modals.

### 6.5 Interactive Vertical Industry Tabs (`Industries.tsx`)
- Dual-pane layout: Vertical list of 10 industry sectors on the left; rich technical solution breakdown with validated metrics and compliance badges on the right.

### 6.6 Technology Ecosystem Matrix (`TechEcosystem.tsx`)
- Tabbed category filter (Frontier AI, Core Languages, Data & Streaming, Cloud & Infra, Enterprise APIs).
- Clean frosted micro-cards displaying framework badges and production roles.

### 6.7 6-Phase Engineering Lifecycle (`DevelopmentProcess.tsx`)
- Connected interactive timeline rail with progress track.
- Phase inspector card displaying deliverables, gate criteria, and SLA guarantees.

### 6.8 Contact & Architecture Discovery (`ContactSection.tsx`)
- Responsive two-column form with client-side validation, service pre-selection handoff, and immediate feedback states.

---

## 7. Reusable CSS Classes (`theme.css`)

```css
/* Section Container */
.theme-section {
  background-color: transparent;
  position: relative;
}

/* Translucent Frosted Glass Card */
.theme-card {
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  border: 1px solid var(--border-card);
  border-radius: var(--card-radius);
  box-shadow: var(--shadow-card);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.theme-card:hover {
  background: var(--glass-bg-hover);
  border-color: var(--color-emerald);
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-4px);
}

/* Primary CTA Button */
.theme-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background-color: var(--color-deep-green);
  color: #FFFFFF;
  font-weight: 700;
  border-radius: var(--button-radius);
  transition: all 0.25s ease;
  box-shadow: 0 4px 14px rgba(6, 63, 48, 0.2);
}

.theme-btn-primary:hover {
  background-color: var(--color-emerald);
  box-shadow: var(--shadow-emerald-glow);
  transform: translateY(-2px);
}

/* Secondary Button */
.theme-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background-color: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  color: var(--color-deep-green);
  font-weight: 700;
  border: 1px solid var(--border-color);
  border-radius: var(--button-radius);
  transition: all 0.25s ease;
}

.theme-btn-secondary:hover {
  background-color: var(--color-mint);
  border-color: var(--color-emerald);
  color: var(--color-emerald-active);
  transform: translateY(-2px);
}

/* Pill Badge */
.theme-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.85rem;
  border-radius: var(--pill-radius);
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(8px);
  border: 1px solid var(--border-card);
  color: var(--text-primary);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
```

---

## 8. Directory Architecture

```
JustdirectAI/
├── DESIGN.md                         # This file: master design specification
├── package.json                      # Project dependencies & scripts
├── tailwind.config.js                # Tailwind theme token extension
├── tsconfig.json                     # TypeScript compiler configuration
├── public/
│   ├── logo.png                      # JUSTDIRECT AI brand logotype
│   └── videos/
│       ├── justdirect_lotus_seamless_10s.mp4  # Looping cybernetic lotus
│       └── lotus_poster.jpg          # Video placeholder poster
└── src/
    ├── app/
    │   ├── globals.css               # Global base rules & Tailwind directives
    │   ├── layout.tsx                # Root layout mounting theme & GlobalBackground
    │   └── page.tsx                  # Single-page assembled landing architecture
    ├── components/
    │   ├── GlobalBackground.tsx      # Fixed light-green background with parallax wash
    │   ├── Navbar.tsx                # Frosted navigation header
    │   ├── MegaMenu.tsx              # Centered enterprise services dropdown
    │   ├── Hero.tsx                  # Two-column hero with typography & CTAs
    │   ├── HeroVideo.tsx             # Feathered radial masked lotus bloom
    │   ├── CorePhilosophy.tsx        # Centered philosophy & 3 frosted cards
    │   ├── ServicesOverview.tsx      # 6 divisions matrix & interactive diagrams
    │   ├── Industries.tsx            # Vertical industry tabs
    │   ├── TechEcosystem.tsx         # Modern tech stack matrix
    │   ├── DevelopmentProcess.tsx    # 6-phase interactive lifecycle timeline
    │   ├── SuccessStories.tsx        # Enterprise case study cards
    │   ├── EngagementModels.tsx      # Dedicated pods & fixed-scope models
    │   ├── AboutSection.tsx          # 6 engineering pillars
    │   ├── ContactSection.tsx        # Validated discovery inquiry form
    │   └── Footer.tsx                # Brand footer & pre-footer banner
    ├── data/
    │   ├── servicesData.ts           # 6 divisions, 48 subservices & capabilities
    │   ├── industriesData.ts         # 10 vertical sectors
    │   ├── techStackData.ts          # Tech categories & frameworks
    │   ├── processData.ts            # 6 engineering phases & deliverables
    │   └── caseStudiesData.ts        # Client case studies & enterprise ROI
    └── styles/
        ├── GlobalTheme.css           # Alias import for global styles
        └── theme.css                 # Master design system tokens & utility classes
```

---

## 9. Design System Governance & Rules
1. **Do Not Hardcode Backgrounds:** Always inherit `--background-gradient` or `.theme-section` (`bg-transparent`) so the global light green background flows seamlessly without section breaks.
2. **Preserve High Contrast:** Headings must use `--color-deep-green` (`#063F30` or `#0E3A26`) over light green/white backgrounds for WCAG AAA accessibility.
3. **Card Consistency:** All feature, service, and philosophy cards must use `.theme-card` or `bg-white/80-85 backdrop-blur-md rounded-2xl border border-[#D8EDE2]`.
4. **No Telemetry Splotches:** Retain clean, unobtrusive design. Do not add floating black telemetry cards or arbitrary HUD overlays.
