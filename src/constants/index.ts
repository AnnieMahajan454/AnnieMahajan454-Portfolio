import leetcodeImg from "../assets/projects/leetcode-mentor.jpg";
import routeImg from "../assets/projects/route-optimizer.jpg";
import cpgImg from "../assets/projects/cpg-platform.jpg";

// ================= PROFILE =================

export const PROFILE = {
  name: "Annie Mahajan",
  role: "AI & Data Engineer",
  tagline: "I build AI agents and data systems that work outside the notebook.",
  intro:
    "Final-year B.Tech CSE (AI & Robotics) student at VIT, graduating in 2027. I take projects from idea to a deployed, tested product: LLM agents with tool calling and RAG, optimisation and ML models, and data pipelines where every record can be traced.",
  status: "Open to AI engineering, data and technology roles for 2027",
  location: "Chennai, India",
  email: "mahajanannie411@gmail.com",
  phone: "+91-9596842411",
  github: "https://github.com/AnnieMahajan454",
  linkedin: "https://www.linkedin.com/in/annie-mahajan-1v7i0v4u/",
};

export const STATS = [
  { value: "6", label: "Projects with code" },
  { value: "3", label: "Live demos" },
  { value: "1", label: "IEEE publication" },
  { value: "2", label: "Internships" },
];

// ================= ABOUT =================

export const ABOUT = [
  "I'm studying Computer Science and Engineering with a specialisation in AI & Robotics at VIT. Most of what I've learned comes from building things end to end and putting them where other people can use them.",
  "My recent work: an AI coding tutor with a tool-calling agent, RAG and a self-hosted API; a delivery planner where an LLM dispatcher re-plans routes when a truck breaks down; and data platforms that validate, quarantine and trace every record.",
  "I care about the parts that make software trustworthy: tests, evaluation, CI, clear documentation and being honest about limitations. I also enjoy the business side: understanding a workflow, finding the bottleneck and automating it.",
];

export const FOCUS = [
  "LLM agents & tool calling",
  "Retrieval-augmented generation",
  "Data engineering & quality",
  "ML for optimisation",
  "APIs, Docker & CI/CD",
  "Analytics & BI",
];

// ================= PROJECTS =================

export type Category = "AI & LLM" | "Data Engineering" | "Backend" | "Analytics";

export type Project = {
  id: string;
  title: string;
  tagline: string;
  categories: Category[];
  image?: string;
  imageBg?: "dark" | "light";
  imageFit?: "cover" | "contain";
  flow: string[];
  built: string[];
  results: { value: string; label: string }[];
  stack: string[];
  live?: string;
  code: string;
  badge?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "leetcode-mentor",
    title: "LeetCode Mentor",
    tagline: "An AI coding tutor that teaches instead of handing out answers.",
    categories: ["AI & LLM", "Backend"],
    image: leetcodeImg,
    imageBg: "dark",
    imageFit: "contain",
    flow: ["Side panel / web app", "Provider router", "Gemini · own API · Gemini Nano", "Tool calls → LeetCode GraphQL", "RAG → grounded answer"],
    built: [
      "Tool-calling agent: the model decides when to read the learner's past submissions (status, failing test, code), with up to 3 tool rounds per answer.",
      "RAG over 34 original DSA pattern notes (136 chunks). BM25, Gemini embeddings and topic tags are merged with Reciprocal Rank Fusion, and early hints never retrieve the solution.",
      "Generative UI: the model returns schema-checked JSON traces that play back as animated dry runs, plus JSON scorecards for timed, AI-assisted mock interviews.",
      "Self-hosted, OpenAI-compatible API: a FastAPI gateway with API keys and per-key rate limits in front of Qwen2.5-Coder on llama.cpp, in Docker.",
    ],
    results: [
      { value: "3", label: "AI providers, incl. on-device" },
      { value: "34", label: "DSA patterns in the knowledge base" },
      { value: "CI", label: "fails if retrieval quality drops" },
    ],
    stack: ["JavaScript", "Chrome MV3", "Gemini API", "RAG", "FastAPI", "llama.cpp", "Docker", "GitHub Actions"],
    live: "https://anniemahajan454.github.io/leetcode-mentor/",
    code: "https://github.com/AnnieMahajan454/leetcode-mentor",
  },
  {
    id: "route-optimizer",
    title: "AI-Assisted Delivery Route Optimizer",
    tagline: "Delivery routes that re-plan themselves when the day changes.",
    categories: ["AI & LLM", "Backend"],
    image: routeImg,
    imageBg: "light",
    flow: ["Dispatcher types an event", "Claude (tool calling)", "Re-planner", "OR-Tools CVRPTW", "XGBoost travel times", "OSM road network"],
    built: [
      "Capacitated vehicle routing with time windows in Google OR-Tools, scored against a nearest-neighbour baseline on the same rules.",
      "Real road distances from OpenStreetMap for south Chennai (28.6k road nodes), with routes drawn on a Folium map.",
      "An XGBoost model predicts travel time from distance, hour and weekday, so the solver plans on realistic traffic instead of a fixed speed.",
      "A Claude dispatcher agent turns plain-English events (breakdowns, urgent orders, cancellations) into tool calls and explains every new plan. Served with FastAPI in Docker on Render.",
    ],
    results: [
      { value: "22%", label: "fewer km than nearest neighbour" },
      { value: "97.3%", label: "on time with 1-hour slots (vs 83.9%)" },
      { value: "~2.3 s", label: "per live re-plan" },
    ],
    stack: ["Python", "OR-Tools", "XGBoost", "Claude API", "OSMnx", "FastAPI", "Docker", "pytest"],
    live: "https://delivery-route-optimizer-k2g2.onrender.com",
    code: "https://github.com/AnnieMahajan454/ai-delivery-route-optimizer",
  },
  {
    id: "cpg-platform",
    title: "CPG Data Engineering & Analytics Platform",
    tagline: "A batch data platform that turns 6.6M raw retail scanner records into trusted tables.",
    categories: ["Data Engineering", "Analytics"],
    image: cpgImg,
    imageBg: "light",
    imageFit: "contain",
    flow: ["Raw scanner files", "Bronze (PySpark)", "Silver + quality quarantine", "Gold star schema", "Partitioned PostgreSQL", "SQL · Streamlit · BI"],
    built: [
      "Bronze → Silver → Gold medallion lake in PySpark, with lineage on every record and incremental, idempotent batches (re-sending a file changes nothing).",
      "Configurable data-quality rules: failing rows go to a quarantine with their reasons, and a quality gate stops bad data reaching the warehouse.",
      "Star schema loaded into a year-partitioned PostgreSQL warehouse, orchestrated by an Airflow DAG in Docker; storage and compute can target S3, Glue or Redshift.",
      "Pricing and promotion analytics on top: demand model, optimiser and a Streamlit app.",
    ],
    results: [
      { value: "6.6M", label: "scanner records ingested" },
      { value: "14×", label: "faster warehouse load (partition swap)" },
      { value: "~2 min", label: "full Airflow run, end to end" },
    ],
    stack: ["PySpark", "Apache Airflow", "PostgreSQL", "SQL", "Docker", "Streamlit", "pytest"],
    code: "https://github.com/AnnieMahajan454/CPG-Revenue-Growth-Analytics-Platform",
  },
  {
    id: "opslens",
    title: "OpsLens: IT Service Operations Analytics",
    tagline: "Decision support for an IT operations manager: what's broken, and what to fix first.",
    categories: ["Analytics", "Data Engineering"],
    badge: "Recognised by Spirax Group",
    flow: ["Incidents · changes · alerts", "Python ETL (validate, upsert)", "PostgreSQL marts", "Health rules + attention queue", "Power BI report"],
    built: [
      "Combines a real incident log (UCI) with change and monitoring data in PostgreSQL staging, core and mart layers through a repeatable, validated ETL.",
      "Explainable service-health rules (Healthy, Degraded, Disrupted…) with the evidence behind each status, and a ranked attention queue with a suggested next action.",
      "Data-freshness and validation tracking, so the report says when the numbers can't be trusted.",
      "Six-page Power BI report (DAX, Power Query) on SLAs, resolution time and backlog.",
    ],
    results: [
      { value: "26", label: "tests (unit + PostgreSQL integration)" },
      { value: "6", label: "Power BI report pages" },
      { value: "ITSM", label: "incident, change & alert data" },
    ],
    stack: ["Python", "pandas", "SQLAlchemy", "PostgreSQL", "Power BI", "DAX", "pytest"],
    code: "https://github.com/AnnieMahajan454/opslens-it-service-analytics",
  },
  {
    id: "network-telemetry",
    title: "Network Telemetry & Fault Detection Engine",
    tagline: "A backend platform for monitoring devices, raising alerts and managing incidents.",
    categories: ["Backend"],
    flow: ["Devices → telemetry", "FastAPI (JWT, rate limits)", "Celery alert engine", "PostgreSQL + Redis", "WebSocket live feed", "Prometheus /metrics"],
    built: [
      "Versioned REST API and WebSockets in FastAPI, with layered routers, services and repositories.",
      "Configurable thresholds trigger alerts that are grouped into incidents, each with a full timeline of status changes.",
      "Celery and Celery Beat run background checks; Redis acts as cache and broker; JWT access and refresh tokens with bcrypt.",
      "Docker Compose stack run against real PostgreSQL and Redis, with CI on every push.",
    ],
    results: [
      { value: "98", label: "automated tests" },
      { value: "99%", label: "test coverage" },
      { value: "Live", label: "Swagger API on Render" },
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "WebSockets", "Docker", "GitHub Actions"],
    live: "https://network-telemetry-api.onrender.com/docs",
    code: "https://github.com/AnnieMahajan454/Network-Telemetry-and-Fault-Detection-Engine",
  },
  {
    id: "customer-migration",
    title: "Customer Migration & Release Validation",
    tagline: "Moving messy legacy customer data into PostgreSQL, with an audit trail for every row.",
    categories: ["Data Engineering"],
    flow: ["CSV + Excel exports", "Schema mapping", "Normalise + validate", "Duplicate resolution", "Transactional load", "Audit reports"],
    built: [
      "Config-driven mapping for each legacy source (billing CSV, CRM Excel) into one normalised PostgreSQL schema.",
      "Deterministic, rule-based duplicate resolution with field-level provenance: every value can be traced to its source row.",
      "Transactional loading, idempotent re-runs and source-drift reconciliation.",
      "Audit reports in Markdown and Excel listing every rejected, merged and review-required record.",
    ],
    results: [
      { value: "Re-runnable", label: "idempotent migrations" },
      { value: "Per field", label: "source lineage" },
      { value: "CI", label: "pytest on every push" },
    ],
    stack: ["Python", "pandas", "SQLAlchemy", "PostgreSQL", "pytest", "Docker"],
    code: "https://github.com/AnnieMahajan454/Customer-Migration-and-Release-Validation-",
  },
];

// ================= SKILLS =================

export type SkillGroup = {
  title: string;
  icon: "ai" | "ml" | "data" | "backend" | "devops" | "bi" | "code";
  skills: string[];
  usedIn: string[]; // project ids
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "AI & LLM Engineering",
    icon: "ai",
    skills: ["Tool / function calling", "RAG", "Embeddings & hybrid search", "Structured output", "Prompt engineering", "Claude & Gemini APIs", "Open models (llama.cpp)"],
    usedIn: ["leetcode-mentor", "route-optimizer"],
  },
  {
    title: "Machine Learning & Optimisation",
    icon: "ml",
    skills: ["XGBoost", "Scikit-learn", "Pandas", "NumPy", "OR-Tools (vehicle routing)", "Demand modelling"],
    usedIn: ["route-optimizer", "cpg-platform"],
  },
  {
    title: "Data Engineering",
    icon: "data",
    skills: ["PySpark", "Apache Airflow", "ETL / ELT", "Medallion architecture", "Star schema", "Data quality & lineage"],
    usedIn: ["cpg-platform", "customer-migration", "opslens"],
  },
  {
    title: "Backend & APIs",
    icon: "backend",
    skills: ["FastAPI", "REST APIs", "WebSockets", "PostgreSQL", "Redis", "Celery", "JWT auth"],
    usedIn: ["network-telemetry", "route-optimizer", "leetcode-mentor"],
  },
  {
    title: "DevOps & Cloud",
    icon: "devops",
    skills: ["Docker & Compose", "GitHub Actions CI/CD", "pytest", "Render", "Hugging Face Spaces", "AWS (Academy)", "Oracle OCI"],
    usedIn: ["leetcode-mentor", "network-telemetry", "route-optimizer"],
  },
  {
    title: "Analytics & BI",
    icon: "bi",
    skills: ["Power BI", "DAX", "Power Query", "SQL analysis", "Excel", "RPA"],
    usedIn: ["opslens", "cpg-platform"],
  },
  {
    title: "Languages & Fundamentals",
    icon: "code",
    skills: ["Python", "SQL", "Java", "JavaScript", "OOP", "DSA", "DBMS", "Networks", "Operating Systems"],
    usedIn: ["leetcode-mentor", "network-telemetry"],
  },
];

// ================= EXPERIENCE =================

export type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  points: string[];
  tags: string[];
};

export const EXPERIENCES: Experience[] = [
  {
    period: "May 2026 – Jul 2026",
    role: "Software Development & Automation Intern",
    company: "Jay Kay Enterprises",
    location: "Jammu, India",
    points: [
      "Mapped the team's manual record-keeping and reporting workflow and automated its repetitive steps using Python and SQL.",
      "Added validation checks that catch wrong or missing entries before they reach reports, and traced data issues back to their source.",
      "Documented each tool with step-by-step guides so non-technical staff could use it on their own.",
    ],
    tags: ["Python", "SQL", "Automation", "Data validation"],
  },
  {
    period: "Sep 2025 – Dec 2025",
    role: "Business Development Intern",
    company: "Sentrix Robotics Pvt. Ltd.",
    location: "Remote",
    points: [
      "Worked with the AI/ML team to explain the product to customers, writing use cases and client documents.",
      "Researched the market and competitors for GloveXR, the company's XR product, to find which customer groups to target.",
    ],
    tags: ["AI/ML products", "Market research", "Client documentation"],
  },
  {
    period: "2024 – 2025",
    role: "Operations Manager",
    company: "Event Managers Club, VIT Chennai",
    location: "Chennai, India",
    points: [
      "Coordinated the content, social media and marketing teams for the college's annual cultural and technical fests.",
      "Planned event timelines, tracked each task to completion and handled on-ground issues on event days.",
    ],
    tags: ["Leadership", "Operations", "Team coordination"],
  },
];

// ================= RESEARCH & RECOGNITION =================

export const PUBLICATION = {
  title:
    "AI-Driven Optimal Path Planning for CT-Guided Interventional Procedures: A Novel Sidecar Architecture for Enhanced Surgical Navigation",
  venue: "IEEE CINS 2025 · Dubai · November 2025",
  role: "Co-author",
  note: "Grew out of our Hack for Health idea, which was selected by Perfint Healthcare.",
  link: "https://ieeexplore.ieee.org/document/11412219",
};

export const RECOGNITION = [
  { title: "Spirax Group case competition", detail: "OpsLens recognised as a solution" },
  { title: "Amazon ML Challenge", detail: "Team ranked in the top 500 in India" },
  { title: "Hack for Health", detail: "Idea selected by Perfint Healthcare" },
  { title: "Visteon SCHOLAR Program", detail: "Selected, 2025" },
];

export const CERTIFICATIONS = [
  { title: "Oracle OCI Generative AI Professional", year: "2025" },
  { title: "Oracle OCI Data Science Professional", year: "2025" },
  { title: "AWS Academy Graduate: Cloud Architecting", year: "2026" },
  { title: "HackerRank SQL", year: "" },
];
