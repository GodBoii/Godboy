export type Project = {
  slug: string;
  number: string;
  title: string;
  client: string;
  type: string;
  year: string;
  category: string;
  awards: string[];
  repoUrl?: string;
  liveUrl?: string;
};

export type ProjectEvidence = {
  summary: string;
  exampleTitle: string;
  example: string;
  kind: string;
  alt: string;
  caption: string;
  sources: Array<{ label: string; url: string }>;
  image: string | null;
};

export type ArchiveProject = Project & Pick<ProjectEvidence, "image" | "kind">;
