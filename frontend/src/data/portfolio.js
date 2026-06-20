// Portfolio static data for Krishna Vamsi Gangisetty

export const profile = {
  name: "Krishna Vamsi Gangisetty",
  role: "Software Developer",
  tagline:
    "Building scalable backend systems with Java, Microservices, Cloud, and AI-powered engineering solutions.",
  location: "United States",
  email: "gangisettykrishnavamsi@gmail.com",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  resumeUrl: "/resume.txt",
  summary:
    "Backend-focused Software Developer with hands-on experience designing distributed, event-driven systems at Amdocs across the Comcast and AT&T telecom platforms. Specializes in Java 17, Spring Boot, Kafka, and cloud-native delivery on AWS, Kubernetes, and OpenShift. Currently expanding into applied AI engineering — building developer-productivity tooling, MCP servers, and RAG pipelines with Spring AI.",
};

export const projects = [
  {
    id: "ai-dev-productivity",
    title: "AI-Powered Developer Productivity Platform",
    summary:
      "Internal platform that augments engineering workflows with LLM agents, RAG over private docs, and IDE-integrated copilots. Cut code-review and onboarding cycle times measurably.",
    tags: ["Spring AI", "RAG", "LangChain", "Java 17", "OpenAI", "Vector DB"],
    accent: "from-sky-500/20 to-blue-600/10",
    size: "lg",
  },
  {
    id: "kafka-event-platform",
    title: "Kafka Event-Driven Microservices Platform",
    summary:
      "High-throughput event backbone powering telecom order orchestration. Designed topics, partitions, schema-registry contracts, and idempotent consumers handling millions of events per day.",
    tags: ["Apache Kafka", "Spring Boot", "Avro", "Schema Registry", "Java"],
    accent: "from-indigo-500/20 to-blue-600/10",
    size: "md",
  },
  {
    id: "cloud-migration",
    title: "Cloud Migration & Telecom Service Orchestration",
    summary:
      "Re-platformed legacy Comcast & AT&T service-orchestration workloads onto AWS + OpenShift. Containerized monoliths into Spring Boot microservices with full CI/CD and observability.",
    tags: ["AWS", "OpenShift", "Kubernetes", "Helm", "Terraform", "Spring Boot"],
    accent: "from-cyan-500/20 to-sky-600/10",
    size: "md",
  },
  {
    id: "mcp-tooling",
    title: "MCP Server & AI Engineering Tooling Suite",
    summary:
      "Custom Model Context Protocol servers exposing internal APIs, databases, and runbooks to AI agents. Includes a tooling SDK so teams can ship safe, auditable AI workflows fast.",
    tags: ["MCP", "Spring AI", "TypeScript", "Python", "FastAPI"],
    accent: "from-blue-500/20 to-indigo-600/10",
    size: "lg",
  },
];

export const skills = {
  Languages: ["Java 17", "Python", "TypeScript", "SQL", "Bash"],
  Frameworks: ["Spring Boot", "Spring Cloud", "Spring AI", "FastAPI", "Hibernate / JPA", "JUnit"],
  "Cloud / DevOps": [
    "AWS (EC2, S3, Lambda, EKS)",
    "Kubernetes",
    "OpenShift",
    "Docker",
    "Helm",
    "Terraform",
    "Jenkins",
    "GitHub Actions",
  ],
  "AI / ML": [
    "RAG Pipelines",
    "MCP (Model Context Protocol)",
    "LangChain",
    "Spring AI",
    "OpenAI / Anthropic APIs",
    "Vector Databases",
  ],
  "Data / Messaging": [
    "Apache Kafka",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "Elasticsearch",
    "Avro / Protobuf",
  ],
  Observability: ["Prometheus", "Grafana", "Splunk", "Dynatrace", "OpenTelemetry"],
};

export const experience = [
  {
    company: "Amdocs",
    role: "Software Developer",
    period: "2022 — Present",
    location: "Telecom Platforms · Comcast & AT&T",
    bullets: [
      "Designed and delivered Java 17 / Spring Boot microservices powering order orchestration across Comcast and AT&T telecom platforms.",
      "Built event-driven flows on Apache Kafka with idempotent consumers, schema-registry contracts, and replay tooling.",
      "Led cloud migration of legacy services to AWS + OpenShift with Helm-based deployments, blue/green rollouts, and full observability.",
      "Mentored junior engineers and ran design reviews for distributed-systems patterns: saga, outbox, CQRS, circuit breaking.",
    ],
    stack: ["Java 17", "Spring Boot", "Kafka", "AWS", "OpenShift", "Kubernetes", "Jenkins"],
  },
  {
    company: "Applied AI Engineering",
    role: "Builder · Side Projects & Research",
    period: "2024 — Present",
    location: "MCP · RAG · Spring AI",
    bullets: [
      "Built an AI-powered developer productivity platform using Spring AI + RAG over internal documentation.",
      "Authored MCP servers exposing internal tools to AI agents in a safe, auditable way.",
      "Published an IEEE research paper applying AI/ML to real-world engineering problems.",
    ],
    stack: ["Spring AI", "MCP", "Python", "LangChain", "OpenAI"],
  },
];

export const research = [
  {
    title: "IEEE Research Publication — AI/ML",
    org: "IEEE",
    description:
      "Peer-reviewed publication exploring applied machine-learning techniques on real-world engineering problems.",
    type: "Publication",
    href: "#",
  },
  {
    title: "AWS Certified — Solutions Architect Track",
    org: "Amazon Web Services",
    description:
      "Coursework + practical certification focus on designing fault-tolerant, cost-optimized workloads on AWS.",
    type: "Certification",
    href: "#",
  },
  {
    title: "Spring Professional / Spring AI",
    org: "VMware Tanzu / Community",
    description:
      "Deep specialization in the Spring ecosystem, including the emerging Spring AI primitives for production LLM apps.",
    type: "Certification",
    href: "#",
  },
];

export const articles = [
  {
    title: "Designing Idempotent Kafka Consumers for Telecom-Scale Workloads",
    date: "2025-09-12",
    readMins: 8,
    tag: "Distributed Systems",
    href: "#",
  },
  {
    title: "From Monolith to Microservices on OpenShift: Lessons from the Trenches",
    date: "2025-07-04",
    readMins: 11,
    tag: "Cloud",
    href: "#",
  },
  {
    title: "Building a Production-Grade MCP Server with Spring AI",
    date: "2025-05-21",
    readMins: 9,
    tag: "AI Engineering",
    href: "#",
  },
  {
    title: "RAG Pipelines That Actually Work: Chunking, Eval, and Guardrails",
    date: "2025-03-02",
    readMins: 12,
    tag: "AI Engineering",
    href: "#",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "research", label: "Research" },
  { id: "blog", label: "Writing" },
  { id: "contact", label: "Contact" },
];
