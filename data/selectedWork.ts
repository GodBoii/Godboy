import { getProjectEvidence } from "./caseModules";

const selection = [
  { slug: "ai-os-website", name: "Aetheria AI", url: "https://aetheriaai.online", caption: "The product site opens around a four-way paper layout. Each section is a different way into Aetheria." },
  { slug: "aetheria-ai-website", name: "Aetheria Workspace", url: "https://aetheriaai.website", caption: "This is the web and mobile workspace, not the product website. The preview shows its signed-out starting point." },
  { slug: "touchline", name: "Touchline", url: "https://parimatch-football-prediction.vercel.app/", caption: "Find a football fixture by date or competition, then inspect the two teams. This preview uses three fictional matches." },
  { slug: "mtpx", name: "MTPX", url: "https://mtp-model-tools-protocol.vercel.app/", caption: "Follow a tool call through the Python runtime: this recorded, offline example returns 42 without contacting a model provider." },
  { slug: "agentic-trading", name: "PolyCognition", url: "https://www.polycognition.online/", caption: "The public introduction explains how the equities research workspace records an agent’s reasoning for review." },
  { slug: "delta-exchange-option-trade", name: "Trade Cognition", url: "https://delta-exchange-option-trade.vercel.app", caption: "The public landing page keeps market analysis separate from the signed-in options workspace. No account or portfolio is shown." },
  { slug: "gods-eye-earth", name: "God’s Eye", url: "https://github.com/GodBoii/Gods-eye", caption: "The keyless edition of the globe filters to NASA’s natural events layer. No live layer is enabled here. Map data © OpenStreetMap contributors." },
];

export function getSelectedWork() {
  return selection.map(item => {
    const { image, alt } = getProjectEvidence(item.slug);
    if (!image) throw new Error(`Selected work has no verified visual: ${item.slug}`);
    return { ...item, image, alt };
  });
}

export type SelectedWork = ReturnType<typeof getSelectedWork>[number];
