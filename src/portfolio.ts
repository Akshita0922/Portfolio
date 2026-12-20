// All site content lives here — edit this file to update the portfolio.
// Client work is anonymised: describe the domain, never the client's name.

// Set NEXT_PUBLIC_SITE_URL / NEXT_PUBLIC_BASE_PATH when deploying (see README.md).
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://akshita0922.github.io/Portfolio",
  name: "Akshita Gupta",
  role: "Technology Analyst & Full Stack Developer",
  // Shown in Google results and link previews — keep it under ~155 characters.
  description:
    "Akshita Gupta — Technology Analyst and Java full-stack developer in Bangalore: Finacle, API integration, Vert.x microservices, Vue.js and AI agents for banking.",
  location: "Bangalore, India",
  email: "akshitaguptabca22@gmail.com",
  phone: "+91-9140854047",
  // Drop a square photo into /public and set e.g. "/akshita-gupta.jpg" to show it in the hero.
  photo: "",
  resumePdf: "/akshita-gupta-resume.pdf",
  locale: "en_IN",
  keywords: [
    "Akshita Gupta",
    "Technology Analyst",
    "Full Stack Developer",
    "Java Developer",
    "Java Full Stack",
    "Vert.x",
    "Spring Boot",
    "Microservices",
    "REST API",
    "Vue.js",
    "React",
    "PostgreSQL",
    "RabbitMQ",
    "Finacle",
    "API Hub",
    "Banking technology",
    "Fintech developer",
    "LangGraph",
    "OpenAI Agent SDK",
    "Bangalore",
  ],
};

export const hero = {
  greeting: "Hi, I'm Akshita",
  roles: ["Technology Analyst", "Java Full Stack Developer", "Banking & Fintech Engineer", "API & AI Agent Builder"],
  pitch:
    "I build and integrate banking software — Finacle scripting, API Hub integrations, Java/Vert.x microservices and Vue.js interfaces — and I'm adding AI agents on top with OpenAI Agent SDK and LangGraph.",
  available: "Open to Java full-stack, banking-tech & AI-integration roles · Bangalore & remote",
  // Used for "willing to work with" lines and structured data.
  regions: ["Bangalore", "Remote", "India"],
};

export const socials = {
  github: "https://github.com/Akshita0922",
  linkedin: "https://www.linkedin.com/in/akshita-gupta-6735b817b",
};

export const stats = [
  { value: "4+", label: "years in banking technology" },
  { value: "10+", label: "REST APIs for loans & onboarding" },
  { value: "2", label: "banking-tech employers" },
  { value: "7.78", label: "CGPA in MCA, MMMUT" },
];

export const certifications: { name: string; issuer: string }[] = [];

export type SkillGroup = { title: string; blurb: string; points: string[]; tools: string[] };

export const whatIDo: SkillGroup[] = [
  {
    title: "Banking Technology",
    blurb: "Finacle customisation and API integration for real banking workflows.",
    points: [
      "Finacle scripting and customisation for business requirements and workflows",
      "API integration through API Hub between banking systems and services",
      "API testing of request/response payloads and end-to-end flows",
    ],
    tools: ["java", "postgresql", "mysql"],
  },
  {
    title: "Backend & Microservices",
    blurb: "Java services that are tested, observable and reliable.",
    points: [
      "Java and Vert.x microservices with 10+ REST APIs for loan processing and onboarding",
      "PostgreSQL/MySQL with RabbitMQ for asynchronous communication",
      "JUnit 5, Mockito and JMeter for coverage and load testing; Jaeger tracing",
    ],
    tools: ["java", "rabbitmq", "postgresql", "maven"],
  },
  {
    title: "Frontend & AI Agents",
    blurb: "Banking UIs in Vue.js, and LLM agents wired into backend APIs.",
    points: [
      "Vue.js, PrimeVue and TailwindCSS UIs for Loans, Accounts, Customer and GL",
      "AI banking chat agent with OpenAI Agent SDK and LangGraph",
      "n8n and OpenAI automation with Pinecone retrieval",
    ],
    tools: ["vue", "react", "tailwind", "openai", "langchain"],
  },
];

export const proficiency = [
  { stack: "Java, Vert.x & Spring Boot", value: 90 },
  { stack: "REST APIs & microservices", value: 90 },
  { stack: "Vue.js & React frontends", value: 80 },
  { stack: "AI agents (OpenAI SDK, LangGraph, n8n)", value: 70 },
];

export type Experience = {
  role: string;
  company: string;
  url?: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    role: "Technology Analyst",
    company: "Infosys",
    url: "https://www.infosys.com",
    period: "Jul 2026 – Present",
    location: "Bangalore",
    summary: "Banking technology: Finacle scripting, API Hub integration and client-facing delivery.",
    highlights: [
      "Develop and customise Finacle scripts to support banking business requirements and application workflows",
      "Work on API integration activities using API Hub for connectivity and data exchange between banking systems and services",
      "Perform API testing by validating request and response payloads, functional behaviour and end-to-end integration flows",
      "Troubleshoot scripting and API integration issues, analyse results and coordinate technical clarifications",
      "Interact with clients to understand requirements, discuss technical solutions and support delivery",
    ],
    tech: ["Finacle", "API Hub", "API testing", "Scripting"],
  },
  {
    role: "Software Engineer",
    company: "Finoli Technology Pvt. Ltd.",
    period: "Nov 2022 – Jun 2026",
    location: "Bangalore",
    summary: "Fintech and core-banking platform: Java/Vert.x microservices, Vue.js UIs and an AI chat agent.",
    highlights: [
      "Engineered consistent banking UIs for Loans, Scheduling, Accounts, Customer and GL Accounts using Vue.js, PrimeVue and TailwindCSS, reducing UI-related defects and improving task completion",
      "Developed Java microservices and 10+ REST APIs for loan processing and customer onboarding",
      "Built scalable Vert.x backends integrating PostgreSQL/MySQL and RabbitMQ for reliable asynchronous communication between core banking modules",
      "Designed modular REST APIs with JUnit 5 and Mockito coverage, using JMeter load tests to improve performance and catch regressions",
      "Used AI tools (ChatGPT, Gemini, Claude, NotebookLM, Gamma.ai) to speed up debugging, API design reviews, test generation and documentation",
      "Developed an AI-powered banking chat agent with OpenAI Agent SDK and LangGraph, integrated with backend APIs for real-time, data-driven customer queries",
    ],
    tech: ["Java", "Vert.x", "Vue.js", "PrimeVue", "PostgreSQL", "RabbitMQ", "JUnit 5", "JMeter", "LangGraph"],
  },
];

export const education = [
  {
    school: "Madan Mohan Malaviya University of Technology, Gorakhpur",
    degree: "Master of Computer Applications (MCA) — 7.78 CGPA",
    period: "2019 – 2022",
  },
];

export const skillRows: { label: string; items: string }[] = [
  { label: "Languages", items: "Java, JavaScript" },
  { label: "Frontend", items: "Vue.js, React.js, PrimeVue, TailwindCSS" },
  { label: "Backend", items: "Java 8, Vert.x, Spring Boot, Microservices, REST APIs" },
  { label: "Banking & Integration", items: "Finacle scripting, Finacle customisation, API Hub, API integration, API testing" },
  { label: "Databases", items: "PostgreSQL, MySQL" },
  { label: "Messaging & Observability", items: "RabbitMQ, Jaeger" },
  { label: "Testing & Performance", items: "JUnit 5, Mockito, JMeter, API testing" },
  { label: "Tools", items: "Git, Jenkins, Maven, VS Code, Asana" },
  { label: "AI / Automation", items: "OpenAI Agent SDK, LangGraph, Prompt Engineering, OpenAI API, n8n, Gradio, Claude, Gemini, ChatGPT" },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  problem: string;
  architecture: string[];
  results: string[];
  tech: string[];
  domain: string;
  link?: string;
  repo?: string;
  featured?: boolean;
  // Accent for the card glow — any two CSS colours.
  gradient: [string, string];
};

export const allProjects: Project[] = [
  {
    slug: "ai-banking-chat-agent",
    name: "AI Banking Chat Agent",
    domain: "Banking & fintech · AI",
    tagline: "A context-aware chat agent that answers customer queries from live banking APIs",
    description:
      "An LLM-based conversational agent for a banking platform, built with OpenAI Agent SDK and LangGraph and connected to backend APIs so answers are based on real, current data.",
    problem:
      "Customers and staff needed quick answers about accounts and loans without navigating several screens, and the answers had to come from live data rather than guesses.",
    architecture: [
      "Conversation workflow modelled as a LangGraph graph with prompt strategies per step",
      "OpenAI Agent SDK tools that call the platform's REST APIs",
      "Context-aware responses that carry conversation state between turns",
      "Response optimisation for real-time, data-driven query handling",
    ],
    results: ["Real-time answers from backend APIs", "Context-aware multi-turn conversations"],
    tech: ["OpenAI Agent SDK", "LangGraph", "Python", "REST APIs", "Prompt Engineering"],
    featured: true,
    gradient: ["#14b8a6", "#6366f1"],
  },
  {
    slug: "loan-processing-microservices",
    name: "Loan Processing Microservices",
    domain: "Banking & fintech",
    tagline: "10+ Java REST APIs for loan processing and customer onboarding",
    description:
      "Java and Vert.x microservices for a fintech platform, covering loan processing and customer onboarding, with PostgreSQL/MySQL storage and RabbitMQ messaging between core banking modules.",
    problem:
      "Core banking modules had to exchange data reliably and at volume, without blocking each other when one part of the platform was slow.",
    architecture: [
      "Vert.x services exposing modular REST APIs",
      "PostgreSQL/MySQL persistence per service",
      "RabbitMQ for reliable asynchronous communication between modules",
      "JUnit 5 and Mockito coverage; JMeter load tests; Jaeger tracing",
    ],
    results: ["10+ REST APIs in production", "Higher throughput with asynchronous messaging", "Regression detection through load and unit tests"],
    tech: ["Java", "Vert.x", "PostgreSQL", "MySQL", "RabbitMQ", "JUnit 5", "Mockito", "JMeter", "Jaeger"],
    featured: true,
    gradient: ["#6366f1", "#ec4899"],
  },
  {
    slug: "banking-ui-platform",
    name: "Banking UI Platform",
    domain: "Banking & fintech",
    tagline: "Consistent Vue.js interfaces for Loans, Scheduling, Accounts, Customer and GL",
    description:
      "A component-driven banking front end built with Vue.js, PrimeVue and TailwindCSS, giving every module the same look, behaviour and accessibility.",
    problem:
      "Separate banking screens had inconsistent UX, which caused UI defects and slowed customers and staff completing everyday tasks.",
    architecture: [
      "Vue.js application with shared PrimeVue components",
      "TailwindCSS design tokens for consistent layout and spacing",
      "Modules for Loans, Scheduling, Accounts, Customer and GL Accounts",
      "Integrated with the Java/Vert.x REST APIs",
    ],
    results: ["Fewer UI-related defects", "Better customer task completion rates"],
    tech: ["Vue.js", "PrimeVue", "TailwindCSS", "JavaScript", "REST APIs"],
    featured: true,
    gradient: ["#f59e0b", "#ec4899"],
  },
  {
    slug: "email-response-agent",
    name: "Automated Email Response & Request Agent",
    domain: "Automation · AI",
    tagline: "Classifies incoming requests and drafts intelligent replies end to end",
    description:
      "An n8n workflow with OpenAI and Pinecone that reads incoming emails, classifies the request and generates an appropriate response automatically.",
    problem: "Repetitive incoming queries took manual time to read, sort and answer.",
    architecture: [
      "n8n workflow triggered by incoming emails",
      "OpenAI API for request classification and response generation",
      "Pinecone vector store for relevant context",
    ],
    results: ["Automated end-to-end handling of incoming queries", "Request classification with generated replies"],
    tech: ["n8n", "OpenAI API", "Pinecone"],
    featured: true,
    gradient: ["#22d3ee", "#8b5cf6"],
  },
  {
    slug: "bank-management-system",
    name: "Bank Management System",
    domain: "Banking",
    tagline: "Customer and employee banking operations with Java, JDBC and PostgreSQL",
    description:
      "A banking application where customers apply for accounts, check balances, deposit, withdraw and transfer money, and employees approve or deny accounts and review balances.",
    problem: "Simulate real banking operations with separate customer and employee roles and a persistent database.",
    architecture: [
      "Java application with JDBC data access to PostgreSQL",
      "Customer and employee roles with login and logout on each page",
      "JUnit tests and Log4j logging, built with Maven",
    ],
    results: ["Full account lifecycle: apply, approve, view, transfer", "Employee tools to add, edit, delete and view accounts"],
    tech: ["Java", "JDBC", "PostgreSQL", "JUnit", "Log4j", "Maven"],
    repo: "https://github.com/Akshita0922/RevatureBankProject1",
    gradient: ["#10b981", "#06b6d4"],
  },
  {
    slug: "sparks-foundation-donation-site",
    name: "Donation Website with Razorpay",
    domain: "Non-profit · Payments",
    tagline: "Payment gateway integration for The Sparks Foundation",
    description:
      "A responsive donation website for The Sparks Foundation with Razorpay payment gateway integration, built with HTML, CSS, JavaScript and Bootstrap.",
    problem: "The foundation needed a simple way to accept online donations securely.",
    architecture: [
      "Static HTML, CSS, JavaScript and Bootstrap pages",
      "Razorpay checkout integrated for donations",
      "Hosted on GitHub Pages",
    ],
    results: ["Live donation flow with a payment gateway"],
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "Razorpay"],
    repo: "https://github.com/Akshita0922/covidpayment.github.io",
    link: "https://akshita0922.github.io/covidpayment.github.io/",
    gradient: ["#f97316", "#ec4899"],
  },
];

export const projects = allProjects.filter((p) => !JSON.stringify(p).includes("TODO"));

export const otherRepos: { name: string; description: string; url: string; tech: string }[] = [
  { name: "code-with-quarkus", description: "Quarkus starter service with Docker and CI scaffolding.", url: "https://github.com/Akshita0922/code-with-quarkus", tech: "Java · Quarkus" },
  { name: "LibraryManagementSystem", description: "Library management web app with Django templates and SQLite.", url: "https://github.com/Akshita0922/LibraryManagementSystem", tech: "Python · Django" },
  { name: "DSAassignment", description: "Data structures and algorithms problems.", url: "https://github.com/Akshita0922/DSAassignment", tech: "Java" },
  { name: "ML-1st-project", description: "First machine-learning project served with Django.", url: "https://github.com/Akshita0922/ML-1st-project", tech: "Python" },
];

export const testimonials: { name: string; role: string; quote: string }[] = [
  // Add 2–3 LinkedIn recommendations here (name, role, quote) — the section stays hidden while empty.
];

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#experience" },
  { label: "Projects", href: "/projects" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/#contact" },
];
