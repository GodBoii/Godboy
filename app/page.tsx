import Link from "next/link";
import { ArrowDown, ArrowUpRight, CodeXml, Cpu, GitBranch, Plane } from "lucide-react";
import { Flight } from "@/components/Flight";
import { Sky } from "@/components/Sky";
import { Postcard } from "@/components/Craft";
import { ShowreelModal } from "@/components/ShowreelModal";
import { projects } from "@/data/projects";
import { playgroundItems } from "@/data/site";

const story = "I’m Prajwal Ghadge. I build AI agents that browse the web, run code, and use tools. I also design the interfaces that let people see what those agents are doing and step in when it matters.";
const featured = new Map([["ai-os", "Aetheria"], ["mtpx", "MTPX"], ["pca", "PCA"]]);
const stops = [
  ["2024", "Learning Python", "My first scripts covered calculators, music recommendations and linear regression.", "simple-python-codes"],
  ["2025", "Building agents", "I started connecting models to market data and tracking how they made decisions.", "agentic-trading"],
  ["2026", "Designing tools", "I built MTPX so agents can call tools, stream events and pick up a session where they left off.", "mtpx"],
];

export default function Home() {
  return (
    <main className="sky">
      <div className="flight-path">
        <Flight />
        <section className="opening">
          <Sky />
          <h1 aria-label="Prajwal Ghadge">
            {[..."PRAJWAL"].map((letter, i) => (
              <span key={i} aria-hidden="true" style={{ animationDelay: `${i * .085}s` }}><i style={{ animationDelay: `-${i * .67}s` }}>{letter}</i></span>
            ))}
          </h1>
          <div className="hero-base">
            <p><CodeXml /> AI Systems Developer</p>
            <a href="#about" aria-label="Scroll to about"><ArrowDown /></a>
            <ShowreelModal />
          </div>
        </section>
        <section id="about">
          <Sky />
          <small>About me</small>
          <h2>Behind the<br /> <em>code.</em></h2>
          <p className="statement">
            <span className="sr-only">{story}</span>
            <span aria-hidden="true">{story.split(" ").map((word, i) => (
              <span className="word" key={i}>{[...word].map((letter, j) => <b key={j}>{letter}</b>)} </span>
            ))}</span>
          </p>
          <Cpu className="chip" aria-hidden="true" />
          <GitBranch className="branch" aria-hidden="true" />
          <Link href="/studio">More about me <ArrowUpRight /></Link>
        </section>
        <section id="work">
          <Sky />
          <div className="wrap">
            <div className="section-head">
              <h2>Selected <em>craft.</em></h2>
              <p>From a desktop AI assistant to the tools and models behind it.</p>
            </div>
            <div className="postcards">
              <svg viewBox="0 0 1200 360" aria-hidden="true">
                <path d="M0 300Q160 440 360 200T700 160T1200 45" />
              </svg>
              {projects.map(project => {
                const title = featured.get(project.slug);
                return title && <Postcard key={project.slug} project={project} title={title} />;
              })}
            </div>
            <details className="experiments">
              <summary>Playground</summary>
              {playgroundItems.map(item => (
                <Link href={`/work/${item.slug}`} key={item.title}>
                  {item.title} <span>{item.year} ↗</span>
                </Link>
              ))}
            </details>
            <Link href="/work" className="archive">All projects <ArrowUpRight /></Link>
          </div>
        </section>
      </div>
      <section className="journey">
        <Sky />
        <div className="wrap">
          <small>Projects over time</small>
          <h2>Flight path<em>.</em></h2>
          <div className="route">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength="1" d="M16 0 C100 18 98 29 53 44 S-24 68 74 100" />
            </svg>
            <Plane aria-hidden="true" />
          </div>
          <ol>
            {stops.map(([year, title, description, slug]) => (
              <li key={year}>
                <time>{year}</time>
                <h3><Link href={`/work/${slug}`}>{title} <ArrowUpRight /></Link></h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
