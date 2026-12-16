import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { footerSocials } from "@/data/site";
import { ClientCache } from "./ClientCache";
import { GlassNav } from "./GlassNav";
import { Street } from "./Street";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ClientCache enabled={process.env.NODE_ENV === "production"} />
      <GlassNav />
      {children}
      <footer id="contact">
        <div className="wrap">
          <div className="signoff">
            <div>
              <h2>Prajwal Ghadge</h2>
              <p>AI Systems Developer</p>
            </div>
            <div>
              <small>Explore</small>
              <Link href="/#about">About</Link>
              <Link href="/work">Craft</Link>
              <Link href="/studio">Studio</Link>
            </div>
            <div>
              <small>Get in touch</small>
              <a href="mailto:prajwalghadge2005@gmail.com">prajwalghadge2005@gmail.com <ArrowUpRight size={17} /></a>
              <div className="socials">
                {footerSocials.filter(link => !link.href.startsWith("mailto:")).map(({ label, href }) => <a key={label} href={href}>{label}</a>)}
              </div>
            </div>
          </div>
          <div className="farewell">
            <p>See you around.</p>
            <a href="#top">Back to top <ArrowUp size={16} /></a>
          </div>
        </div>
        <Street />
        <div className="wrap">
          <div className="credits">© 2026 Prajwal Ghadge</div>
        </div>
      </footer>
    </>
  );
}
