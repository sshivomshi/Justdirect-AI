export interface EngagementModel {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bestFor: string;
  features: string[];
  recommendedBadge?: string;
  iconName: string;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "project-based",
    title: "Project-Based Development",
    subtitle: "Defined scope, fixed deliverables & predictable timeline",
    description: "Ideal for businesses with clear project requirements and milestone objectives. We take end-to-end ownership from discovery through production deployment.",
    bestFor: "MVPs, specific AI integrations, standalone software builds, and strategic feasibility audits.",
    features: [
      "Fixed timeline and transparent milestone budget",
      "Dedicated Project Lead & Solution Architect",
      "Full IP ownership and clear deliverable sign-offs",
      "Post-launch warranty & stabilization period",
      "Comprehensive architectural documentation",
    ],
    iconName: "Target",
  },
  {
    id: "dedicated-team",
    title: "Dedicated Engineering Team",
    subtitle: "Autonomous cross-functional engineers embedded into your vision",
    description: "Augment your internal technical capacity with pre-vetted senior AI engineers, full-stack developers, and MLOps architects who work exclusively on your product roadmap.",
    bestFor: "Fast-growing venture-backed startups and enterprises modernizing core digital products.",
    features: [
      "Senior AI, full-stack, and DevOps engineers",
      "Seamless integration with your Jira, Slack, & Git",
      "Flexible scaling of team size as requirements evolve",
      "Direct sprint planning and daily standups",
      "Zero recruitment overhead and instant velocity",
    ],
    recommendedBadge: "Most Popular",
    iconName: "Users",
  },
  {
    id: "managed-services",
    title: "Managed AI Services",
    subtitle: "24/7 SLA-backed monitoring, optimization & evolution",
    description: "Ensure your mission-critical AI systems, multi-agent swarms, and cloud infrastructure maintain 99.99% uptime, optimal token economics, and peak accuracy.",
    bestFor: "Enterprises with deployed AI systems requiring continuous governance, cost optimization, and retraining.",
    features: [
      "24/7 AgentOps telemetry and incident response",
      "Proactive model drift and hallucination monitoring",
      "Continuous token spend and compute cost optimization",
      "Regular model evaluation against new frontier LLMs",
      "Quarterly architectural review & feature enhancement",
    ],
    iconName: "ShieldCheck",
  },
];
