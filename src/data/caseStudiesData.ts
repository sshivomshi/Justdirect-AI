export interface CaseStudy {
  id: string;
  projectName: string;
  category: string;
  industry: string;
  summary: string;
  businessChallenge: string;
  solutionDeveloped: string;
  technologiesUsed: string[];
  measurableOutcomes: {
    metric: string;
    label: string;
  }[];
  architectureHighlights: string[];
}

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    id: "autonomous-underwriting-agent",
    projectName: "Autonomous Credit & Compliance Agent Network",
    category: "AI Agent Systems",
    industry: "Fintech & Banking",
    summary: "Multi-agent LangGraph system orchestrating cross-document verification, credit bureau ingestion, and automated audit trails.",
    businessChallenge: "Financial loan officers were spending an average of 4.5 hours per commercial loan application manually cross-referencing tax filings, KYC documents, and bank statements, creating a 5-day review backlog.",
    solutionDeveloped: "Architected a distributed multi-agent system using LangGraph and Claude 3.5. Specialist agents extract financial tables, verify authenticity against registry APIs, evaluate compliance against credit policies, and produce an auditable loan memorandum.",
    technologiesUsed: ["LangGraph", "Claude 3.5 Sonnet", "FastAPI", "PostgreSQL", "Qdrant", "AWS"],
    measurableOutcomes: [
      { metric: "78%", label: "Reduction in Loan Processing Time" },
      { metric: "100%", label: "Audit Trail Compliance Coverage" },
      { metric: "4.8x", label: "Increase in Weekly Processed Volume" },
    ],
    architectureHighlights: [
      "Deterministic state-machine transitions preventing hallucinated approval paths",
      "Cryptographic SHA-256 verification of input source documents",
      "Human-in-the-loop review triggers for borderline risk scores",
    ],
  },
  {
    id: "industrial-defect-vision",
    projectName: "Edge Computer Vision & Automated Quality Control",
    category: "Computer Vision",
    industry: "Manufacturing & Industrial Automation",
    summary: "High-speed conveyor defect detection utilizing fine-tuned YOLOv8 and TensorRT running on edge industrial compute units.",
    businessChallenge: "High-precision precision stamping manufacturing encountered micro-fractures in metal housings that manual human inspectors only caught at a 92% rate, causing costly downstream automotive warranty recalls.",
    solutionDeveloped: "Engineered a low-latency edge computer vision pipeline with dual high-speed industrial cameras. Integrated TensorRT-accelerated defect classification running at 60 FPS directly on factory floor industrial PCs.",
    technologiesUsed: ["YOLOv8", "Python", "PyTorch", "TensorRT", "Docker", "MQTT"],
    measurableOutcomes: [
      { metric: "99.8%", label: "Defect Detection Accuracy" },
      { metric: "< 18ms", label: "Inference Latency Per Part" },
      { metric: "0", label: "Customer Warranty Recalls Post-Launch" },
    ],
    architectureHighlights: [
      "Zero-latency edge processing with local buffer queues",
      "Automated robotic arm pneumatic reject actuator integration",
      "Nightly model drift diagnostics uploaded to central MLOps registry",
    ],
  },
  {
    id: "enterprise-rag-knowledge-vault",
    projectName: "Hybrid Search Enterprise Knowledge Brain",
    category: "Generative AI",
    industry: "Enterprise & Professional Services",
    summary: "Secure hybrid semantic-lexical RAG platform querying 450,000+ technical patents, contracts, and engineering schematics.",
    businessChallenge: "Senior engineers and legal teams spent upwards of 12 hours weekly searching through siloed SharePoint, Confluence, and legacy PDF repositories to locate prior technical patents and contract clauses.",
    solutionDeveloped: "Deployed an enterprise RAG knowledge engine featuring dense semantic vector embeddings (BGE-M3) combined with BM25 lexical sparse search in Qdrant, guarded by role-based document access controls.",
    technologiesUsed: ["Next.js", "OpenAI", "Qdrant", "FastAPI", "Docker", "Azure Kubernetes"],
    measurableOutcomes: [
      { metric: "91%", label: "Query Retrieval Precision" },
      { metric: "11 hrs", label: "Saved Weekly Per Senior Engineer" },
      { metric: "450k+", label: "Internal Documents Indexed Securely" },
    ],
    architectureHighlights: [
      "Hierarchical chunking preserving complex table headers and metadata",
      "Dynamic re-ranking using Cohere Rerank before context injection",
      "Strict row-level security mapped to Active Directory permissions",
    ],
  },
  {
    id: "b2b-saas-workflow-automation",
    projectName: "Event-Driven Omnichannel Workflow Engine",
    category: "AI Automation",
    industry: "E-commerce & Retail",
    summary: "Scalable asynchronous pipeline coordinating customer lifecycle journeys, inventory replenishment, and ERP synchronizations.",
    businessChallenge: "A high-growth retail brand experienced data discrepancies between Shopify Plus, NetSuite ERP, and marketing automation tools, resulting in inventory stockouts and delayed fulfillment notifications.",
    solutionDeveloped: "Designed an event-driven automation framework utilizing n8n, Redis streams, and Node.js microservices. Integrated AI reasoning to automatically route customer order exceptions and generate supplier purchase orders.",
    technologiesUsed: ["n8n", "Node.js", "Redis", "PostgreSQL", "Shopify GraphQL", "AWS Lambda"],
    measurableOutcomes: [
      { metric: "99.98%", label: "Order Sync Reliability" },
      { metric: "45 min -> 30 sec", label: "Inventory Synchronization Latency" },
      { metric: "$320k", label: "Annualized Operating Cost Reduction" },
    ],
    architectureHighlights: [
      "Dead-letter queues with automated exponential backoff retries",
      "Intelligent classification of customer address delivery exceptions",
      "Real-time Grafana telemetry alerting on webhook spikes",
    ],
  },
  {
    id: "predictive-patient-triage",
    projectName: "Clinical Risk Stratification & Readmission Predictor",
    category: "Machine Learning",
    industry: "Healthcare & Medical Technology",
    summary: "XGBoost and deep tabular model predicting 30-day hospital readmission risk from anonymized physiological vitals and lab trends.",
    businessChallenge: "Hospital network faced financial penalties under CMS guidelines due to avoidable 30-day congestive heart failure readmissions, needing predictive indicators prior to discharge.",
    solutionDeveloped: "Trained and deployed a calibrated predictive machine learning model leveraging historical EHR data. Generates SHAP explainability values alongside each risk score so attending physicians understand the clinical drivers.",
    technologiesUsed: ["Python", "Scikit-learn", "XGBoost", "FastAPI", "Docker", "PostgreSQL"],
    measurableOutcomes: [
      { metric: "0.87", label: "AUROC Classification Score" },
      { metric: "24%", label: "Decrease in 30-Day Readmissions" },
      { metric: "100%", label: "SHAP Explainability for Clinicians" },
    ],
    architectureHighlights: [
      "HIPAA-compliant on-premises deployment container",
      "Feature engineering on longitudinal lab result deltas",
      "Seamless integration into EPIC FHIR clinical workflows",
    ],
  },
  {
    id: "cloud-native-devops-platform",
    projectName: "Multi-Tenant Enterprise SaaS Infrastructure",
    category: "SaaS Applications",
    industry: "Digital Engineering & Cloud",
    summary: "Kubernetes-orchestrated microservices backend serving 1.2M monthly active users with 99.99% availability.",
    businessChallenge: "Legacy monolithic application suffered from frequent deployment downtime, slow database query degradation during traffic spikes, and lack of horizontal autoscaling.",
    solutionDeveloped: "Refactored the architecture into containerized Golang & Node.js microservices hosted on AWS EKS with Terraform Infrastructure as Code, automated Canary deployments, and distributed database sharding.",
    technologiesUsed: ["Next.js", "Node.js", "Kubernetes", "AWS EKS", "Terraform", "PostgreSQL"],
    measurableOutcomes: [
      { metric: "99.99%", label: "Production Service Uptime" },
      { metric: "65%", label: "Cloud Infrastructure Cost Savings" },
      { metric: "14x", label: "Faster Deployment Cycles" },
    ],
    architectureHighlights: [
      "Zero-downtime Blue/Green deployments via ArgoCD",
      "Automated Horizontal Pod Autoscaler (HPA) reacting in seconds",
      "End-to-end distributed tracing via OpenTelemetry",
    ],
  },
];
