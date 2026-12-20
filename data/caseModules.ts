import featured from "./evidence/featured.json";
import middle from "./evidence/middle.json";
import learning from "./evidence/learning.json";
import gallery from "./evidence/gallery.json";
import type { ProjectEvidence } from "@/lib/types";

// Every archive entry has its own evidence record; never substitute another project's media.
const bySlug: Record<string, ProjectEvidence> = { ...featured, ...middle, ...learning, ...gallery };

export function getProjectEvidence(slug: string): ProjectEvidence {
  const evidence = bySlug[slug];
  if (!evidence) throw new Error(`No project evidence for ${slug}`);
  return evidence;
}
