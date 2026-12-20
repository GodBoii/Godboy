import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProjectEvidence } from "@/data/caseModules";
import { projects } from "@/data/projects";
import { getNextProject, getProject } from "@/lib/utils";
import { TextReveal } from "@/components/TextReveal";
import { CaseModules } from "@/components/case-study/CaseModules";
import styles from "@/components/case-study/CaseStudy.module.css";

type Params = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return { title: "Project not found" };
  const evidence = getProjectEvidence(project.slug);
  const title = `${project.title} | ${project.category}`;
  const images = evidence.image ? [{ url: evidence.image, alt: evidence.alt }] : [];
  return {
    title, description: evidence.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { type: "article", url: `/work/${project.slug}`, title, description: evidence.summary, siteName: "Godboy", images },
    twitter: { card: images.length ? "summary_large_image" : "summary", title, description: evidence.summary, images },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const evidence = getProjectEvidence(project.slug);
  const next = getNextProject(project.slug);
  return (
    <main className={styles.case}>
      <article className="wrap">
        <header>
          <div className={styles.kicker}>
            <Link href="/work"><ArrowLeft size={15} aria-hidden="true" /> Project archive</Link>
            <span>No. {project.number} / {project.year}</span>
          </div>
          <TextReveal as="h1" className={styles.title}>{project.title}</TextReveal>
          <div className={styles.intro}>
            <p className={styles.summary}>{evidence.summary}</p>
            <div className={styles.subject}>
              <span>{project.category}</span>{project.type}
              <div className={styles.links}>
                {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer">Repository</a>}
                {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Project site</a>}
              </div>
            </div>
          </div>
        </header>
        <CaseModules evidence={evidence} />
        <nav className={styles.foot} aria-label="Project navigation">
          <a href="#contact">Let&apos;s collaborate</a>
          <Link href={`/work/${next.slug}`}>Next: {next.title} <ArrowRight size={17} aria-hidden="true" /></Link>
        </nav>
      </article>
    </main>
  );
}
