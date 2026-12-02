export interface TechItem {
  name: string;
  category: string;
  description: string;
  tag: string;
  iconName: string;
}

export interface TechCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
  items: TechItem[];
}

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "ai-llms",
    name: "AI & Large Language Models",
    iconName: "BrainCircuit",
    description: "Frontier multimodal foundation models and state-of-the-art agent orchestration frameworks.",
    items: [
      {
        name: "OpenAI",
        category: "Foundational Models",
        description: "GPT-4o, reasoning models (o1/o3), and structured JSON completions for enterprise agents.",
        tag: "Frontier LLM",
        iconName: "Bot",
      },
      {
        name: "Google Gemini",
        category: "Multimodal AI",
        description: "Gemini 1.5 Pro / Flash with 2M token context windows and native audio/video processing.",
        tag: "Long Context",
        iconName: "Sparkles",
      },
      {
        name: "Claude",
        category: "Reasoning & Coding",
        description: "Anthropic Claude 3.5 Sonnet for nuanced reasoning, computer use, and code synthesis.",
        tag: "Complex Logic",
        iconName: "Cpu",
      },
      {
        name: "LangChain",
        category: "AI Framework",
        description: "Modular abstractions for chaining prompts, memory buffers, and tool-calling integrations.",
        tag: "Pipelines",
        iconName: "Link2",
      },
      {
        name: "LangGraph",
        category: "Multi-Agent Systems",
        description: "Stateful, cyclical multi-agent graph architecture for robust enterprise autonomous swarms.",
        tag: "Agentic Graph",
        iconName: "GitFork",
      },
    ],
  },
  {
    id: "automation",
    name: "Intelligent Automation",
    iconName: "Workflow",
    description: "Self-hosted and cloud orchestration tools connecting legacy databases with AI agents.",
    items: [
      {
        name: "n8n",
        category: "Workflow Automation",
        description: "Self-hostable, fair-code workflow automation with native LangChain AI agent nodes.",
        tag: "Enterprise Ops",
        iconName: "Workflow",
      },
      {
        name: "Make",
        category: "Visual Integration",
        description: "Visual integration platform connecting thousands of SaaS endpoints with low latency.",
        tag: "SaaS Bridges",
        iconName: "Blocks",
      },
      {
        name: "Zapier",
        category: "Cloud Triggers",
        description: "Rapid prototyping and event-driven triggers for enterprise SaaS ecosystems.",
        tag: "Rapid Integration",
        iconName: "Zap",
      },
    ],
  },
  {
    id: "machine-learning",
    name: "Machine Learning & Data Science",
    iconName: "BarChart3",
    description: "Deep learning libraries and statistical modeling packages for custom tabular and sensory AI.",
    items: [
      {
        name: "Python",
        category: "Core Language",
        description: "The gold standard for computational intelligence, scientific computing, and asynchronous APIs.",
        tag: "Language",
        iconName: "Terminal",
      },
      {
        name: "PyTorch",
        category: "Deep Learning",
        description: "Dynamic tensor computation and neural network development for custom embedding architectures.",
        tag: "Tensors",
        iconName: "Flame",
      },
      {
        name: "TensorFlow",
        category: "Production ML",
        description: "End-to-end machine learning platform with TF Lite for mobile and embedded edge inference.",
        tag: "Edge ML",
        iconName: "Cpu",
      },
      {
        name: "Scikit-learn",
        category: "Predictive Analytics",
        description: "Efficient tools for predictive data analysis, gradient boosting, and clustering.",
        tag: "Classification",
        iconName: "BarChart3",
      },
    ],
  },
  {
    id: "frontend-backend",
    name: "Frontend & Backend Engineering",
    iconName: "Code2",
    description: "Modern, high-velocity web architectures ensuring sub-second response times and rock-solid APIs.",
    items: [
      {
        name: "React",
        category: "UI Architecture",
        description: "Component-driven reactive frontend architecture with concurrent rendering.",
        tag: "UI Library",
        iconName: "Atom",
      },
      {
        name: "Next.js",
        category: "Web Framework",
        description: "Server-side rendering, streaming SSR, and edge compute for enterprise web apps.",
        tag: "Production Web",
        iconName: "Globe",
      },
      {
        name: "Node.js",
        category: "Backend Runtime",
        description: "Event-driven asynchronous runtime powering distributed microservices and websocket streams.",
        tag: "Runtime",
        iconName: "Server",
      },
      {
        name: "FastAPI",
        category: "AI Backend",
        description: "High-performance Python API framework with automatic OpenAPI documentation and Pydantic typing.",
        tag: "High Throughput",
        iconName: "Rocket",
      },
    ],
  },
  {
    id: "data-databases",
    name: "Data & Vector Databases",
    iconName: "Database",
    description: "Relational persistence, flexible document stores, and high-dimensional semantic search indexes.",
    items: [
      {
        name: "PostgreSQL",
        category: "Relational SQL",
        description: "Enterprise ACID relational database with pgvector for integrated vector similarity search.",
        tag: "Relational + Vector",
        iconName: "Database",
      },
      {
        name: "MongoDB",
        category: "Document Store",
        description: "Scalable document database with dynamic schema support and Atlas Search.",
        tag: "NoSQL",
        iconName: "Layers",
      },
      {
        name: "Qdrant",
        category: "Vector Database",
        description: "Rust-engineered vector database with advanced payload filtering and high QPS retrieval.",
        tag: "RAG Engine",
        iconName: "Radar",
      },
      {
        name: "Pinecone",
        category: "Managed Vector Cloud",
        description: "Serverless vector database designed for billion-scale semantic search and low latency.",
        tag: "Serverless Search",
        iconName: "Search",
      },
    ],
  },
  {
    id: "cloud-devops",
    name: "Cloud, Containers & DevOps",
    iconName: "Cloud",
    description: "Scalable, resilient cloud platforms and automated MLOps pipelines with zero-downtime rollouts.",
    items: [
      {
        name: "AWS",
        category: "Cloud Infrastructure",
        description: "Elastic Compute, Amazon Bedrock, ECS, S3, and automated IAM security policies.",
        tag: "Cloud Leader",
        iconName: "Cloud",
      },
      {
        name: "Azure",
        category: "Enterprise Cloud",
        description: "Azure OpenAI Service, AKS, and enterprise identity management with Active Directory.",
        tag: "Enterprise Cloud",
        iconName: "ShieldCheck",
      },
      {
        name: "Docker",
        category: "Containerization",
        description: "Standardized lightweight container images for reproducible deployment across environments.",
        tag: "Containers",
        iconName: "Container",
      },
      {
        name: "Kubernetes",
        category: "Container Orchestration",
        description: "Automated scaling, self-healing, and traffic routing for distributed microservice clusters.",
        tag: "Orchestration",
        iconName: "Boxes",
      },
      {
        name: "MLflow",
        category: "ML Lifecycle",
        description: "Open-source platform for experiment tracking, model registry, and governance.",
        tag: "MLOps",
        iconName: "GitBranch",
      },
    ],
  },
];
