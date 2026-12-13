import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { footerSocials } from "@/data/site";
import { ClientCache } from "./ClientCache";
import { GlassNav } from "./GlassNav";
import { Sky } from "./Sky";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ClientCache enabled={process.env.NODE_ENV === "production"} />
      <GlassNav />
      {children}
      <footer id="contact">
        <Sky dusk />
        <div className="wrap">
          <div className="signoff">
            <div>
              <small>Get in touch</small>
              <h2>Drop me<br />a line.</h2>
              <a href="mailto:prajwalghadge2005@gmail.com">prajwalghadge2005@gmail.com <ArrowUpRight /></a>
              <Link href="/contact">Start a project <ArrowUpRight /></Link>
            </div>
            <Image className="landing" src="/media/prajwal-chair.webp" alt="Prajwal seated in a tall black chair" width={1024} height={1536} unoptimized />
          </div>
          <div className="socials">
            {footerSocials.map(({ label, href }) => <a key={label} href={href}>{label}</a>)}
          </div>
          <div className="credits">
            <span>© 2026 Prajwal Ghadge</span>
            <a href="#top">Back to top <ArrowUp size={16} /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
