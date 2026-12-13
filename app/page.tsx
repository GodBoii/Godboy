import Link from "next/link";
import { ArrowDown, ArrowUpRight, CodeXml, Send } from "lucide-react";
import { Flight } from "@/components/Flight";
import { ShowreelModal } from "@/components/ShowreelModal";
import { selectedProjects } from "@/data/projects";
import { playgroundItems } from "@/data/site";
import { Media } from "@/components/Media";

function Birds() {
  return (
    <svg className="birds" viewBox="0 0 180 100" aria-hidden="true">
      <defs>
        <path id="gull" d="M0 0Q11 -1 18 6Q23 0 36 0Q23 4 18 12Q13 5 0 0" />
      </defs>
      <use href="#gull" transform="translate(12 36) rotate(-15)" />
      <use href="#gull" transform="translate(75 15) scale(.65) rotate(12)" />
      <use href="#gull" transform="translate(65 62) scale(.8) rotate(8)" />
      <use href="#gull" transform="translate(118 42) scale(.48) rotate(-9)" />
      <use href="#gull" transform="translate(148 75) scale(.34)" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="sky">
      <div className="flight-path">
        <Flight />
        <section className="opening">
          <h1 aria-label="Prajwal Ghadge">Prajwal</h1>
          <Birds />
          <div className="hero-base">
            <p><CodeXml /> AI Systems Developer</p>
            <a href="#about" aria-label="Scroll to about"><ArrowDown /></a>
            <ShowreelModal />
          </div>
        </section>
        <section id="about" className="wrap">
          <div>
            <h2>About me</h2>
            <p>I’m Prajwal Ghadge. I build AI agents and the tools they use, and share my work on GitHub as <a href="https://github.com/GodBoii">GodBoii</a>.</p>
            <p>With Aetheria, I’m exploring how people can steer an agent as it browses the web and runs code. MTPX is the Python toolkit I built to connect models to tools.</p>
            <Link className="action" href="/studio">More about me <ArrowUpRight /></Link>
          </div>
        </section>
      </div>
      <section id="work" className="wrap">
        <h2>Selected work</h2>
        <div className="postcards">
          {selectedProjects.filter(project => project.slug !== "mtpx-documentation-frontend").map(project => (
            <Link key={project.slug} href={`/work/${project.slug}`}>
              <Media src={project.media} alt={project.title} />
              <small>{project.category} · {project.year}</small>
              <h3>{project.title}<ArrowUpRight /></h3>
            </Link>
          ))}
        </div>
        <Link className="action" href="/work">All projects <ArrowUpRight /></Link>
      </section>
      <section className="journey wrap">
        <h2>Flight path</h2>
        <ol>
          <li><time>2024</time><Link href="/work/simple-python-codes">Python experiments</Link></li>
          <li><time>2025</time><Link href="/work/agentic-trading">Trading agents</Link></li>
          <li><time>2026</time><Link href="/work/mtpx">MTPX</Link><Send /></li>
        </ol>
      </section>
      <section className="lab wrap">
        <h2>Playground</h2>
        <div>
          {playgroundItems.map(item => (
            <Link href={`/work/${item.slug}`} key={item.title}>
              <Media src={item.media} alt={item.title} />
              {item.title} · {item.year}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
