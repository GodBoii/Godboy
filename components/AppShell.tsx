import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { ContactPost } from "./ContactPost";
import { ClientCache } from "./ClientCache";
import { GlassNav } from "./GlassNav";
import { PortfolioAnalytics } from "./PortfolioAnalytics";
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
              <small>Explore</small>
              <Link href="/#about">About</Link>
              <Link href="/work">Craft</Link>
              <Link href="/studio">Studio</Link>
            </div>
            <ContactPost />
          </div>
          <div className="farewell">
            <p>See you around.</p>
            <a href="#top">Back to top <ArrowUp size={16} /></a>
          </div>
        </div>
        <Street />
        <div className="wrap">
          <div className="credits">
            © 2026 Prajwal Ghadge{" "}
            <PortfolioAnalytics />
          </div>
        </div>
      </footer>
    </>
  );
}
