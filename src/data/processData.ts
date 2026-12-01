export interface ProcessStep {
  step: string;
  name: string;
  tagline: string;
  description: string;
  deliverables: string[];
  iconName: string;
}

export const DEVELOPMENT_PROCESS: ProcessStep[] = [
  {
    step: "01",
    name: "Discover",
    tagline: "Uncover core business requirements & technical feasibility",
    description: "We conduct deep-dive stakeholder workshops, analyze existing datasets and architectural bottlenecks, and quantify the highest-value opportunities for AI and digital engineering.",
    deliverables: ["Technical Feasibility Report", "Data Readiness Audit", "Value Proposition Matrix"],
    iconName: "Search",
  },
  {
    step: "02",
    name: "Strategize",
    tagline: "Define optimal technical approach & system blueprint",
    description: "We map out foundational model selections, data pipelines, infrastructure targets, and risk governance protocols to establish a clear transformation roadmap.",
    deliverables: ["AI Architecture Blueprint", "Milestone Roadmap & Phasing", "Tech Stack Decision Records"],
    iconName: "Compass",
  },
  {
    step: "03",
    name: "Design",
    tagline: "Architect systems, schemas, and frictionless UI/UX",
    description: "We engineer precise data contracts, API specifications, multi-agent state machines, and intuitive enterprise interface wireframes tested with target end-users.",
    deliverables: ["Interactive Prototypes & Specs", "System Data Flow Diagrams", "Security & RBAC Matrix"],
    iconName: "PenTool",
  },
  {
    step: "04",
    name: "Engineer",
    tagline: "Build, train, integrate, and rigorously test",
    description: "Our cross-functional teams write clean, production-grade code, integrate vector retrieval pipelines, train/fine-tune models, and execute automated regression test suites.",
    deliverables: ["Modular Source Code", "Automated Test Suites", "Integration APIs & Agents"],
    iconName: "Cpu",
  },
  {
    step: "05",
    name: "Deploy",
    tagline: "Launch seamlessly with zero disruption to active operations",
    description: "We implement containerized cloud orchestration, automated CI/CD pipelines, staging dry-runs, and zero-downtime blue/green deployments into your production cloud.",
    deliverables: ["Production Cloud Environment", "Automated CI/CD Workflows", "Comprehensive System Docs"],
    iconName: "Rocket",
  },
  {
    step: "06",
    name: "Optimize",
    tagline: "Continuous telemetry, agent ops, and performance tuning",
    description: "Post-launch, our engineers monitor model inference latency, eliminate hallucinations, optimize token spend, and integrate continuous feedback loops to ensure ongoing ROI.",
    deliverables: ["24/7 Monitoring Dashboards", "Monthly Performance Reports", "Model Retraining Schedules"],
    iconName: "LineChart",
  },
];
