import Link from "next/link";
import { ArrowDown, CodeXml, Cpu, GitBranch, Plane } from "lucide-react";
import { Flight } from "@/components/Flight";
import { Sky } from "@/components/Sky";
import { getSelectedWork } from "@/data/selectedWork";
import { Craft } from "@/components/Craft";
import { ShowreelModal } from "@/components/ShowreelModal";

const story = "I’m Prajwal Ghadge. I build AI agents that browse the web, run code, and use tools. I also design the interfaces that let people see what those agents are doing and step in when it matters.";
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
          <Link href="/studio">More about me <code aria-hidden="true">{"-->"}</code></Link>
        </section>
        <section id="work">
          <Sky />
          <div className="wrap">
            <div className="section-head">
              <h2>Selected <em>craft.</em></h2>
              <p>AI workspaces, tools and live dashboards. Open a project to take a closer look.</p>
            </div>
            <Craft projects={getSelectedWork()} />
            <Link href="/work" className="archive">
              <svg aria-hidden="true" viewBox="0 0 210 74" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 60V10h5V5h54v5h6v5h126v5h5v10" />
                <path d="M3 63h5V29h5v-5h193v9h-4v16h-4v15h-5v5H8v-5H3Z" />
                <path d="M82 10h36m6 0h5m5 0h5" />
              </svg>
              <span>All projects <code aria-hidden="true">{"-->"}</code></span>
            </Link>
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
                <h3><Link href={`/work/${slug}`}>{title} <code aria-hidden="true">{"-->"}</code></Link></h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
