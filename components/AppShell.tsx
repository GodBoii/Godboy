import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, CodeXml } from "lucide-react";
import { footerSocials } from "@/data/site";
import { ClientCache } from "./ClientCache";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ClientCache enabled={process.env.NODE_ENV === "production"} />
      <header id="top">
        <nav className="flight-nav" aria-label="Main">
          <Link href="/" aria-label="Prajwal Ghadge home"><CodeXml size={24} /></Link>
          <Link href="/#about">About</Link>
          <Link href="/#work">Work</Link>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      {children}
      <footer id="contact">
        <h2>Get in touch</h2>
        <Image src="/media/prajwal-chair.webp" alt="Prajwal seated in a tall black chair" width={1024} height={1536} unoptimized />
        <Link className="action" href="/contact">Start a project <ArrowUpRight /></Link>
        <div className="socials">
          {footerSocials.map(({ label, href }) => <a key={label} href={href}>{label}</a>)}
        </div>
        <div className="credits">
          <span>© 2026 Prajwal Ghadge</span>
          <a href="#top">Back to top <ArrowUp size={16} /></a>
        </div>
      </footer>
    </>
  );
}
