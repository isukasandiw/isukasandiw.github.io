import { ArrowDown, ArrowUpRight, BrainCircuit, Database, Download, Layers3, MapPin, Network, Server } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SocialLinks from "@/components/ui/SocialLinks";
import { personal } from "@/data/personal";

function FocusDiagram() {
  return (
    <aside className="focus-diagram" aria-labelledby="focus-title">
      <div className="focus-diagram__label">
        <Layers3 size={16} aria-hidden="true" />
        <h2 id="focus-title">Engineering focus</h2>
      </div>
      <div className="focus-diagram__canvas">
        <div className="focus-diagram__feature"><Server size={23} aria-hidden="true" /><span>Backend engineering</span></div>
        <div className="focus-diagram__branch" aria-hidden="true"><span /></div>
        <ul className="focus-diagram__nodes">
          <li><Database size={19} aria-hidden="true" />Data & APIs</li>
          <li><Network size={19} aria-hidden="true" />Distributed systems</li>
          <li><BrainCircuit size={19} aria-hidden="true" />Agentic AI</li>
        </ul>
      </div>
    </aside>
  );
}

export default function Hero({ cvUrl }: { cvUrl: string | null }) {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading" tabIndex={-1}>
      <Container className="hero__layout">
        <div className="hero__copy">
          <p className="eyebrow hero-enter"><span className="status-dot" aria-hidden="true" /> Hello, world</p>
          <h1 id="hero-heading" className="hero-enter">{personal.name}</h1>
          <p className="hero__role hero-enter">{personal.title}</p>
          <p className="hero__description hero-enter">{personal.summary}</p>
          <div className="hero__actions hero-enter">
            <Button href="#projects">View My Projects <ArrowUpRight size={17} aria-hidden="true" /></Button>
            {cvUrl && <Button href={cvUrl} variant="secondary" download><Download size={17} aria-hidden="true" /> Download CV</Button>}
          </div>
          <div className="hero__links hero-enter">
            <SocialLinks email={personal.email} />
            <span className="hero__location"><MapPin size={16} aria-hidden="true" /> {personal.location}</span>
          </div>
        </div>
        <FocusDiagram />
        <a href="#education" className="hero__scroll"><ArrowDown size={16} aria-hidden="true" /> Education</a>
      </Container>
    </section>
  );
}
