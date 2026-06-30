export type EntryKind = "role" | "project" | "education" | "milestone";

export type TagTone = "neutral" | "accent" | "cool" | "warm";

export interface Tag {
  label: string;
  tone?: TagTone;
}

export interface LinkRef {
  label: string;
  href: string;
}

export interface TimelineEntry {
  id: string;
  /** ISO-ish year-month, used only for ordering */
  start: string;
  /** Display period */
  period: string;
  kind: EntryKind;
  /** One-line header */
  title: string;
  /** Sub-header — org, company, or context */
  org?: string;
  location?: string;
  /** Role this project belongs to (for project entries) */
  parentRole?: string;
  /** Short classification: Product / Freelance / Hackathon / Hobby / Internal */
  type?: string;
  /** Headline metric or outcome */
  impact?: string;
  summary: string;
  bullets?: string[];
  tags?: Tag[];
  links?: LinkRef[];
  /** Mark as a turning point in the narrative */
  milestone?: boolean;
}

/* --------------------------------------------------------------- */
/* Roles                                                           */
/* --------------------------------------------------------------- */

const roles: TimelineEntry[] = [
  {
    id: "carbonteq-l3",
    start: "2026-04",
    period: "Apr 2026 — Present",
    kind: "role",
    title: "Senior Software Engineer · L3",
    org: "Carbonteq",
    location: "Lahore",
    summary:
      "Leading architecture on data-automation products and an internal effort to make agentic coding a first-class way we ship.",
    bullets: [
      "Architected BATflo v2 via DDD & hexagonal architecture — a self-service data import pipeline (agent swarm) that removed dev-reliant ETL bottlenecks, cutting turnaround from days to minutes for non-technical users.",
      "Built a VRP-based scheduling engine on Google Route Optimization API that automates complex field-technician routing and constraint management.",
      "Lead the Harness engineering initiative: helped the team build customized agent harnesses on Claude Code, Codex and Cursor, wired into Linear & GitHub with background agents and skill files.",
    ],
    tags: [
      { label: "DDD" },
      { label: "Hexagonal Arch", tone: "cool" },
      { label: "Agent Swarms", tone: "accent" },
      { label: "Agentic Coding", tone: "accent" },
      { label: "Route Optimization" },
    ],
  },
  {
    id: "carbonteq-l2",
    start: "2025-06",
    period: "Jun 2025 — Mar 2026",
    kind: "role",
    title: "Software Engineer · L2",
    org: "Carbonteq",
    location: "Lahore",
    summary:
      "Backend, data pipelines and cloud infra on Azure for AI products serving high-net-worth and healthcare clients.",
    bullets: [
      "PRV8 — an AI-powered travel concierge for HNIs: multi-agent architecture in LangGraph with agents that search flights and rooms against user preferences.",
      "FCH by Viral Solutions — automated data-entry workflows for First Class Healthcare using Gemini Flash 3.0 structured outputs.",
    ],
    tags: [
      { label: "Azure" },
      { label: "LangGraph", tone: "cool" },
      { label: "Multi-Agent", tone: "accent" },
      { label: "Gemini 3.0" },
      { label: "Data Pipelines" },
    ],
  },
  {
    id: "gaper-ase",
    start: "2023-05",
    period: "May 2023 — May 2025",
    kind: "role",
    title: "Associate Software Engineer",
    org: "Gaper.io / Mezino Technologies",
    location: "Hybrid",
    summary:
      "Two years owning the lifecycle of AI consumer apps under Jetrr (Gaper × Game District JV) — from mobile to backend to cloud infra, plus running an intern program.",
    bullets: [
      "Envision AI — AI photo generator competing with Vyro's Imagine Art; shipped 60K+ downloads. Owned the backend: moved stable-diffusion fine-tuning off GCP Vertex AI onto GKE, cutting cold-start from ~10 min to ~1 min, and later to 1–2 min with PEFT/LoRA on RunPod.",
      "TutorCat AI — generative AI homework-help chatbot, 40K+ downloads. Built LLM tools that pulled relevant YouTube videos into step-by-step answers. CI/CD via Cloud Build + Cloud Deploy, infra automated with Pulumi + Kubernetes.",
      "Led a 2024 summer internship program for 10 undergrads — designed technical projects and trained interns in GCP, containerization and MLOps.",
    ],
    tags: [
      { label: "GKE / Kubernetes", tone: "cool" },
      { label: "Stable Diffusion", tone: "warm" },
      { label: "DreamBooth / LoRA", tone: "warm" },
      { label: "Vertex AI" },
      { label: "Pulumi" },
      { label: "Cloud Build/Deploy" },
    ],
  },
  {
    id: "gaper-intern",
    start: "2023-04",
    period: "Apr 2023 — May 2023",
    kind: "role",
    title: "Software Engineer Intern",
    org: "Gaper.io",
    location: "Hybrid",
    summary:
      "A two-month internship that turned into a two-year role. Prototyped with the freshly-released GPT-4 API at high velocity.",
    bullets: [
      "Recruiter AI — an AI matchmaking platform for recruiters and engineers, built to outperform conventional ATS systems.",
      "Built a Langchain-based RAG system on GPT-4 for matching precision; structured JSON was the hard part.",
      "Stood up infra on AWS: EC2, RDS PostgreSQL, API Gateway, Route 53, S3, ElasticSearch.",
    ],
    tags: [
      { label: "GPT-4", tone: "accent" },
      { label: "Langchain", tone: "cool" },
      { label: "RAG", tone: "accent" },
      { label: "AWS" },
    ],
  },
];

/* --------------------------------------------------------------- */
/* Projects (hobby / freelance / hackathon) — inserted by date      */
/* --------------------------------------------------------------- */

const projects: TimelineEntry[] = [
  {
    id: "batflo",
    start: "2026-04",
    period: "2026",
    kind: "project",
    parentRole: "Carbonteq · L3",
    type: "Product",
    title: "BATflo v2",
    org: "Certified Backflow Testing",
    impact: "Days → minutes turnaround",
    summary:
      "A self-service data import platform and VRP scheduling engine for field-technician operations.",
    bullets: [
      "Agent swarm technique eliminated dev-reliant ETL — non-technical users import their own data.",
      "VRP scheduling engine on Google Route Optimization API automates routing & constraint management.",
    ],
    tags: [
      { label: "DDD", tone: "cool" },
      { label: "Hexagonal", tone: "cool" },
      { label: "Agent Swarm", tone: "accent" },
    ],
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/certified-backflow-testing" },
    ],
  },
  {
    id: "prv8",
    start: "2025-06",
    period: "2025",
    kind: "project",
    parentRole: "Carbonteq · L2",
    type: "Product",
    title: "PRV8",
    org: "AI Travel Concierge for HNIs",
    impact: "Multi-agent",
    summary:
      "AI agents that search flights and rooms against user preferences for high-net-worth travellers.",
    bullets: [
      "Backend, data pipelines and cloud infrastructure on Azure.",
      "Multi-agent architecture orchestrated with LangGraph.",
    ],
    tags: [
      { label: "Azure" },
      { label: "LangGraph", tone: "cool" },
      { label: "Multi-Agent", tone: "accent" },
    ],
    links: [
      { label: "beta-app.prv8.com", href: "https://beta-app.prv8.com" },
      { label: "LinkedIn", href: "https://www.linkedin.com/company/prv8global/" },
    ],
  },
  {
    id: "fch",
    start: "2025-06",
    period: "2025",
    kind: "project",
    parentRole: "Carbonteq · L2",
    type: "Automation",
    title: "First Class Healthcare",
    org: "Viral Solutions",
    impact: "Automated data entry",
    summary:
      "Automated data-entry workflows for a healthcare client using Gemini Flash 3.0 structured outputs.",
    bullets: ["Reduced manual data entry overhead with structured-output extraction."],
    tags: [
      { label: "Gemini 3.0", tone: "accent" },
      { label: "Structured Outputs", tone: "cool" },
    ],
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/firstclass-healthcare" },
    ],
  },
  {
    id: "envision",
    start: "2023-07",
    period: "Jul 2023 — 2025",
    kind: "project",
    parentRole: "Gaper · ASE",
    type: "Consumer App",
    title: "Envision AI",
    org: "Jetrr (Gaper × Game District)",
    impact: "60K+ downloads",
    summary:
      "An AI photo generator competing with Vyro's Imagine Art — users upload images, a GPU loads a SD container, fine-tunes with DreamBooth, and returns personalised art.",
    bullets: [
      "Stable diffusion on Vertex AI took ~30 min for a first run. A Google architect pointed us to Kubernetes.",
      "I jumped in with no prior K8s experience and within 7–14 days moved workloads from Vertex AI Jobs to K8s Jobs — 30 min → 5 min, making the product viable.",
      "Later moved to PEFT/LoRA on RunPod → 1–2 min generation, matching competitor speeds.",
    ],
    tags: [
      { label: "Stable Diffusion", tone: "warm" },
      { label: "DreamBooth", tone: "warm" },
      { label: "GKE", tone: "cool" },
      { label: "LoRA / PEFT", tone: "warm" },
      { label: "RunPod" },
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/ai-photo-generator-envision/id6474200275" },
      { label: "jetrr.com", href: "https://jetrr.com/" },
    ],
  },
  {
    id: "tutorcat",
    start: "2023-08",
    period: "2023 — 2025",
    kind: "project",
    parentRole: "Gaper · ASE",
    type: "Consumer App",
    title: "TutorCat AI",
    org: "Jetrr",
    impact: "40K+ downloads",
    summary:
      "A generative AI homework-help chatbot that walks students through subjects step by step.",
    bullets: [
      "Built LLM tools so the model could pull in relevant YouTube videos as suggestions.",
      "Owned the full lifecycle: mobile, backend, cloud infra, CI/CD (Cloud Build + Cloud Deploy), IaC (Pulumi + Kubernetes).",
    ],
    tags: [
      { label: "LLM Tools", tone: "accent" },
      { label: "Pulumi" },
      { label: "Cloud Build/Deploy" },
      { label: "Kubernetes", tone: "cool" },
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/tutorcat-ai-homework-help/id6504099216" },
      { label: "solvemate-ai.jetrr.app", href: "https://solvemate-ai.jetrr.app" },
    ],
  },
  {
    id: "recruiter-ai",
    start: "2023-04",
    period: "Apr — Jun 2023",
    kind: "project",
    parentRole: "Gaper · Intern",
    type: "Product",
    title: "Recruiter AI",
    org: "Gaper.io",
    summary:
      "AI-powered matchmaking platform for recruiters and engineers — better than a conventional ATS.",
    bullets: [
      "Langchain + RAG on GPT-4 for matching precision; structured JSON was the painful part.",
      "AWS infra: EC2, RDS PostgreSQL, API Gateway, Route 53, S3, ElasticSearch.",
    ],
    tags: [
      { label: "GPT-4", tone: "accent" },
      { label: "RAG", tone: "accent" },
      { label: "AWS" },
      { label: "Langchain", tone: "cool" },
    ],
    links: [{ label: "recruiterai.gaper.io", href: "https://recruiterai.gaper.io" }],
  },
  {
    id: "gen-nft",
    start: "2023-03",
    period: "Mar 2023",
    kind: "project",
    type: "Hackathon",
    title: "Generative NFTs",
    org: "Hackathon — won, led to my internship",
    impact: "Won the hackathon",
    summary:
      "An app that took a text prompt, generated an image via OpenAI DALL·E 2, and minted it as an NFT on-chain.",
    milestone: true,
    bullets: [
      "Built with the then-new DALL·E 2 API + on-chain minting.",
      "Winning this hackathon is what opened the door to my first professional role at Gaper.",
    ],
    tags: [
      { label: "DALL·E 2", tone: "accent" },
      { label: "Blockchain", tone: "warm" },
      { label: "Hackathon", tone: "accent" },
    ],
  },
  {
    id: "preperoni",
    start: "2023-02",
    period: "Feb 2023",
    kind: "project",
    type: "Freelance",
    title: "Preperoni",
    org: "First paid project",
    summary:
      "A digital SAT prep platform. A friend had the practice material; I built the product end to end.",
    bullets: [
      "Self-hosted Appwrite as BaaS on a DigitalOcean droplet (I wanted the room to experiment, not just use managed Firebase).",
      "Configured SSL, domains and auth, then shipped a Next.js frontend on Vercel.",
    ],
    tags: [
      { label: "Next.js" },
      { label: "Appwrite", tone: "cool" },
      { label: "DigitalOcean" },
      { label: "Freelance", tone: "accent" },
    ],
  },
  {
    id: "enrollment-planner",
    start: "2022-08",
    period: "Aug 2022",
    kind: "project",
    type: "Hobby",
    title: "Enrollment Planner",
    org: "Hobby project as a student",
    summary:
      "Made course planning easier at university — experiment with permutations, find conflict-free schedules, visualise them.",
    bullets: [
      "Full-stack Next.js app with a course-PDF data parser.",
      "React drag-and-drop + calendar view to compare schedules.",
    ],
    tags: [
      { label: "Next.js" },
      { label: "Full-stack" },
      { label: "Hobby", tone: "accent" },
    ],
  },
];

/* --------------------------------------------------------------- */
/* Education                                                       */
/* --------------------------------------------------------------- */

const education: TimelineEntry[] = [
  {
    id: "lums",
    start: "2022-01",
    period: "BS Computer Science",
    kind: "education",
    title: "Lahore University of Management Sciences",
    org: "BS in Computer Science",
    summary: "GPA 3.5 / 4.0 · Dean's Honor List",
    bullets: [
      "Coursework: Data Structures, Algorithms, Databases, Software Engineering, Distributed Systems.",
    ],
    tags: [
      { label: "Dean's Honor List", tone: "accent" },
      { label: "Distributed Systems" },
      { label: "Databases" },
    ],
  },
];

/* Latest → oldest. Education anchored near the start of the journey. */
export const timeline: TimelineEntry[] = [...roles, ...projects, ...education].sort(
  (a, b) => (a.start < b.start ? 1 : a.start > b.start ? -1 : 0),
);

/* --------------------------------------------------------------- */
/* Offcuts — smaller freelance work, shown as a marquee            */
/* --------------------------------------------------------------- */

export interface Offcut {
  id: string;
  title: string;
  blurb: string;
  tags: string[];
  href?: string;
}

export const offcuts: Offcut[] = [
  {
    id: "cyo",
    title: "CYO Design",
    blurb: "Luxury brand website with a voice + multilingual AI jewellery-design assistant.",
    tags: ["AI Assistant", "Voice", "Multilingual", "Luxury"],
    href: "https://cyodesign.com/en/",
  },
  {
    id: "iot",
    title: "IoT Dashboard",
    blurb: "Full-stack IoT dashboard on DigitalOcean Managed Kubernetes with an HiveMQ MQTT broker.",
    tags: ["Kubernetes", "MQTT", "Firebase Auth", "IoT"],
  },
];

/* --------------------------------------------------------------- */
/* Profile / contact                                               */
/* --------------------------------------------------------------- */

export const profile = {
  name: "Umer Naeem",
  role: "Software Engineer",
  location: "Lahore, Pakistan",
  email: "me@umernaeem.com",
  phone: "+92 322 8555 123",
  site: "umernaeem.com",
  links: [
    { label: "GitHub", href: "https://github.com/umruhaya" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/umer-naeem-780638211" },
  ] as LinkRef[],
  stack: {
    Languages: ["TypeScript", "Python", "Golang"],
    Cloud: ["GCP", "AWS", "Azure", "Docker", "Kubernetes", "Terraform / Pulumi"],
    App: ["Node.js / Bun", "React", "Next.js", "PostgreSQL"],
    AI: ["LangGraph", "Langchain", "RAG", "Stable Diffusion", "Gemini", "GPT-4"],
  },
};
