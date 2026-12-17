import { projects } from "./projects";

export type FocusArea = {
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  links: Array<{ label: string; href: string; external?: boolean }>;
};

export type AboutFact = {
  label: string;
  value: string;
};

export type StackGroup = {
  group: string;
  items: string;
};

export type Principle = {
  title: string;
  body: string;
};

export type Milestone = {
  year: string;
  summary: string;
};

export const navLinks = [
  { label: "projects", href: "/work" },
  { label: "about", href: "/studio" },
  { label: "contact", href: "#contact" },
];

export const socials = [
  { label: "twitter", href: "https://x.com/Godboiiiiii" },
  { label: "instagram", href: "https://www.instagram.com/7.15.4.2.15.25/" },
];

export const footerSocials = [
  { label: "Instagram", href: "https://www.instagram.com/7.15.4.2.15.25/" },
  { label: "Twitter", href: "https://x.com/Godboiiiiii" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/prajwal-ghadge-44a1a1242/" },
  { label: "GitHub", href: "https://github.com/GodBoii" },
  { label: "Threads", href: "https://www.threads.com/@7.15.4.2.15.25" },
  { label: "Email", href: "mailto:prajwalghadge2005@gmail.com" },
];

export const aboutFacts: AboutFact[] = [
  { label: "Based in", value: "Navi Mumbai, India" },
  { label: "Handle", value: "@GodBoii" },
  { label: "Primary focus", value: "Aetheria AI & Trading" },
  { label: "Public archive", value: `${projects.length} projects since 2024` },
];

export const focusAreas: FocusArea[] = [
  {
    number: "01",
    title: "Aetheria AI (AI-OS)",
    subtitle: "Personal agent assistant for desktop, web, and mobile",
    summary:
      "Built to handle real tasks on a computer or phone instead of stopping at chat. Across an Electron desktop app, a PWA web client, and Capacitor Android/iOS apps backed by Python, Flask, Socket.IO, Redis, and Docker sandboxes, Aetheria manages coding workspaces, server and local browsers, desktop screen and input control, file vaults, slide and video rendering, scheduled runs, and on-device offline models.",
    links: [
      { label: "AI-OS project", href: "/work/ai-os" },
      { label: "Web & mobile client", href: "/work/aetheria-ai-website" },
      { label: "aetheriaai.online", href: "https://aetheriaai.online", external: true },
    ],
  },
  {
    number: "02",
    title: "Autonomous Trading Systems",
    subtitle: "Indian stock market & crypto markets",
    summary:
      "Trading software that separates continuous market discovery from multi-agent evaluation and execution. For Indian equities (PolyCognition on BSE/NSE via DhanHQ), background scanners filter liquidity, volatility, relative volume, and VWAP setups before running technical, order-book, catalyst, and risk checks. For crypto (TradeCognition on Delta Exchange and Binance), the stack covers options and spot workflows, strategy replay, chart-vision evaluation, and live risk controls.",
    links: [
      { label: "PolyCognition", href: "https://www.polycognition.online/", external: true },
      { label: "TradeCognition", href: "https://www.tradecognition.online/", external: true },
      { label: "Delta Exchange build", href: "/work/delta-exchange-option-trade" },
    ],
  },
  {
    number: "03",
    title: "Protocols, Research & Tooling",
    subtitle: "Runtimes and infrastructure underneath",
    summary:
      "Supporting tools built around the main products: MTPX (a Python SDK, CLI, and TUI on PyPI for explicit model-tool contracts, session stores, and MCP transports), PCA (PyTorch transformer experiments with GQA/RoPE, Lightning Attention, MLA, and MoE routing), God's Eye (a Go security scanner and Earth console), Touchline, and Ubuntu Control for operating self-hosted Docker stacks over SSH and Cloudflare Tunnels.",
    links: [
      { label: "MTPX", href: "/work/mtpx" },
      { label: "PCA research", href: "/work/pca" },
      { label: "All projects", href: "/work" },
    ],
  },
];

export const aboutPrinciples: Principle[] = [
  {
    title: "End-to-end builds",
    body: "I prefer owning the vertical slice from backend APIs, sandboxes, and database schemas up to desktop shells, mobile bridges, and interfaces.",
  },
  {
    title: "Inspectable autonomy",
    body: "Whether an agent is editing a codebase, controlling a window, or sizing a trade, every tool call, state change, and risk limit stays visible and stoppable.",
  },
  {
    title: "Tested against real runs",
    body: "I rely on historical market replays, sandboxed checks, server logs, and production telemetry rather than static prompt demos.",
  },
];

export const stackGroups: StackGroup[] = [
  {
    group: "Agents & Backend",
    items: "Python, Flask, FastAPI, Socket.IO, Agno, MTPX, PyTorch, Docker, Redis, Playwright",
  },
  {
    group: "Frontend & Native",
    items: "TypeScript, Next.js, React, Electron, Capacitor (Android / iOS), Three.js, GSAP",
  },
  {
    group: "Data, Infra & Markets",
    items: "Supabase, PostgreSQL, Convex, Go, Cloudflare Tunnels, DhanHQ, Delta Exchange, Binance",
  },
];

export const timelineNotes: Milestone[] = [
  {
    year: "2024",
    summary:
      "Started publishing Python code on GitHub—early trading scripts, regression exercises, and voice-routed LLM utilities.",
  },
  {
    year: "2025",
    summary:
      "Built the first AI-OS and Aetheria architecture, connecting language models to sandboxes, browsers, and persistent memory.",
  },
  {
    year: "2026",
    summary:
      "Published mtpx to PyPI, expanded Aetheria across desktop and mobile with local inference, and built autonomous trading systems for Indian equities and crypto.",
  },
];
