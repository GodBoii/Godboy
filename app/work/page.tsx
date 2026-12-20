import { ProjectArchive } from "@/components/ProjectArchive";
import { getProjectEvidence } from "@/data/caseModules";
import { projects } from "@/data/projects";

export default function WorkPage() {
  const entries = projects.map((project) => {
    const { image, kind } = getProjectEvidence(project.slug);
    return { ...project, image, kind };
  });
  return <ProjectArchive entries={entries} />;
}
