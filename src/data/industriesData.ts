export interface IndustryItem {
  id: string;
  title: string;
  iconName: string;
  tagline: string;
  description: string;
  aiApplications: string[];
  metricsHighlight: string;
}

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "healthcare",
    title: "Healthcare & Medical Technology",
    iconName: "Stethoscope",
    tagline: "Clinical intelligence & diagnostic automation",
    description: "Empower healthcare systems with HIPAA-compliant clinical documentation, medical imaging vision models, and predictive patient monitoring.",
    aiApplications: [
      "Clinical notes extraction & EHR summarization",
      "Medical vision for diagnostic triage",
      "Predictive bed-occupancy & triage analytics",
    ],
    metricsHighlight: "42% reduction in clinician documentation hours",
  },
  {
    id: "fintech",
    title: "Banking & Financial Services",
    iconName: "Landmark",
    tagline: "Algorithmic risk & fraud intelligence",
    description: "Modernize risk assessment, anti-money laundering (AML), automated credit scoring, and multi-modal customer onboarding.",
    aiApplications: [
      "Real-time transaction fraud detection",
      "Algorithmic credit underwriting engines",
      "Autonomous KYC & document verification",
    ],
    metricsHighlight: "99.4% precision in suspicious transaction flagging",
  },
  {
    id: "edtech",
    title: "Education & EdTech",
    iconName: "GraduationCap",
    tagline: "Personalized learning pathways & student copilots",
    description: "Deliver adaptive curriculum engines, automated grading copilots, and 24/7 AI tutors customized to individual student comprehension.",
    aiApplications: [
      "Adaptive learning pace algorithms",
      "Multilingual AI homework & exam assistance",
      "Student retention & churn prediction",
    ],
    metricsHighlight: "3.2x higher course completion rates",
  },
  {
    id: "ecommerce",
    title: "E-commerce & Retail",
    iconName: "ShoppingBag",
    tagline: "Predictive merchandising & conversational commerce",
    description: "Maximize conversion through hyper-personalized product recommendations, dynamic pricing engines, and AI shopping concierges.",
    aiApplications: [
      "Semantic hybrid catalog search",
      "Dynamic inventory & pricing optimization",
      "Conversational cart assistance & returns automation",
    ],
    metricsHighlight: "28% boost in average order value (AOV)",
  },
  {
    id: "manufacturing",
    title: "Manufacturing & Industrial Automation",
    iconName: "Factory",
    tagline: "Defect detection & predictive equipment maintenance",
    description: "Reduce downtime and assembly line bottlenecks with edge computer vision, automated sensor telemetry, and digital twins.",
    aiApplications: [
      "Real-time visual defect detection on conveyor lines",
      "Predictive vibration & heat failure analytics",
      "Supply inventory automated replenishment",
    ],
    metricsHighlight: "65% drop in unplanned machine downtime",
  },
  {
    id: "realestate",
    title: "Real Estate & PropTech",
    iconName: "Building",
    tagline: "Valuation models & virtual leasing agents",
    description: "Streamline property management, algorithmic real estate valuations, architectural floorplan generation, and 24/7 automated inquiry agents.",
    aiApplications: [
      "Automated automated valuation models (AVM)",
      "Lease agreement abstraction & compliance",
      "Virtual conversational leasing assistants",
    ],
    metricsHighlight: "85% of leasing inquiries answered instantly",
  },
  {
    id: "logistics",
    title: "Logistics & Supply Chain",
    iconName: "Truck",
    tagline: "Route dispatch & multimodal cargo tracking",
    description: "Solve complex vehicle routing, warehouse pick-path routing, customs documentation classification, and demand volatility forecasting.",
    aiApplications: [
      "Multi-stop dynamic route optimization",
      "Automated bill-of-lading (BOL) document parsing",
      "Container dwell time & port delay forecasting",
    ],
    metricsHighlight: "18% reduction in last-mile fuel expenditure",
  },
  {
    id: "media",
    title: "Media & Entertainment",
    iconName: "Film",
    tagline: "Generative studio workflows & content localization",
    description: "Accelerate media production with automated video editing pipelines, subtitle translation, generative voice dubbing, and asset metadata tagging.",
    aiApplications: [
      "Multilingual AI voice cloning & dubbing",
      "Automated highlight reel generation",
      "Visual asset tag extraction & vector search",
    ],
    metricsHighlight: "5x faster post-production turnaround",
  },
  {
    id: "marketing",
    title: "Marketing & Advertising",
    iconName: "Sparkles",
    tagline: "Algorithmic creative generation & conversion optimization",
    description: "Scale performance marketing with predictive ad creative variants, cross-channel attribution modeling, and hyper-targeted audience clustering.",
    aiApplications: [
      "Dynamic ad creative & copy synthesis",
      "Cross-channel algorithmic budget allocation",
      "Predictive customer lifetime value (pLTV) models",
    ],
    metricsHighlight: "34% improvement in blended ROAS",
  },
  {
    id: "enterprise",
    title: "Enterprise & Professional Services",
    iconName: "BriefcaseBusiness",
    tagline: "Knowledge graph retrieval & contract intelligence",
    description: "Empower legal, accounting, and consulting firms with enterprise search across millions of documents, contract review, and automated reporting.",
    aiApplications: [
      "Enterprise RAG across internal repositories",
      "Redline & contract clause compliance analysis",
      "Autonomous financial report drafting",
    ],
    metricsHighlight: "70% faster diligence review cycles",
  },
];
