export const navLinks = [
  { label: "projects", href: "/work" },
  { label: "builds", href: "/studio" },
  { label: "contact", href: "/contact" },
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

export const services = [
  "AI-OS and agent systems",
  "Model-tool protocols",
  "Python SDKs and CLIs",
  "Next.js product websites",
  "Realtime dashboards",
  "Automation prototypes",
  "Supabase-backed apps",
  "Motion-led interfaces",
];

export const stats = [
  { label: "GitHub since", value: "2022" },
  { label: "Public repos", value: "27" },
  { label: "Current focus", value: "AI-OS" },
  { label: "Builder name", value: "GodBoii" },
  { label: "Mode", value: "Solo" },
];

export const contactOptions = {
  services: [
    "AI agent system",
    "Python SDK or CLI",
    "Protocol or tool runtime",
    "Next.js website",
    "Realtime dashboard",
    "Automation prototype",
    "Product interface",
  ],
  budgets: ["Under $1k", "$1k-$5k", "$5k-$10k", "$10k-$20k", "$20k+"],
  deadlines: ["Yes", "No, I'm in no rush", "No deadline, but ASAP please"],
  sources: ["GitHub", "LinkedIn", "X", "Instagram", "YouTube", "Other"],
};

export const studioGallery = [
  { src: "/media/Godboy.png", caption: "Godboy identity study - 2026" },
  { src: "/media/image copy 7.png", caption: "AI interface fragments - 2026" },
  { src: "/media/prajwal.png", caption: "Prajwal maker portrait - 2026" },
  { src: "/media/aetheria-ai-chatUI.png", caption: "Aetheria agent console - 2025" },
  { src: "/media/polcognitive-agent.png", caption: "Polycognitive reasoning surface - 2025" },
  { src: "/media/image copy 4.png", caption: "Protocol notes in motion - 2025" },
  { src: "/media/image copy 5.png", caption: "Runtime UI exploration - 2025" },
  { src: "/media/image copy 8.png", caption: "Open-source launch scraps - 2025" },
].map((item) => item.src.includes("polcognitive") ? { ...item, src: "/media/polycognitive-agent.png" } : item);

export const playgroundItems = [
  { title: "AI-OS", slug: "ai-os", year: "2026", media: "/media/aehteriai-ppt-website.mp4" },
  { title: "mtpx", slug: "mtpx", year: "2025", media: "/media/MTP-website.mp4" },
  { title: "PCA", slug: "pca", year: "2025", media: "/media/polycognitive-agent.png" },
  { title: "Aetheria", slug: "aetheria-ai-website", year: "2025", media: "/media/aetheria-ai-chatUI.png" },
  { title: "Polymarket", slug: "polymarket", year: "2026", media: "/media/image copy 8.png" },
  { title: "Trading Agents", slug: "agentic-trading", year: "2025", media: "/media/agentic-trading.mp4" },
];
