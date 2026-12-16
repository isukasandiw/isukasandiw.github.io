import { BrainCircuit, CodeXml, Database, Network, Server, Wrench, Cloud } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import TechBadges from "@/components/ui/TechBadges";
import { skills } from "@/data/skills";

const icons = {
  languages: CodeXml,
  web: Server,
  storage: Database,
  infrastructure: Cloud,
  distributed: Network,
  ai: BrainCircuit,
  tools: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="portfolio-section">
      <Container className="section-reveal">
        <SectionHeading id="skills-heading" title="Technical skills" />
        <div className="skills-grid">
          {skills.map((category) => {
            const Icon = icons[category.id];
            return (
              <article key={category.id} className="portfolio-card skill-card" data-category={category.id}>
                <div className="skill-card__title"><span className="icon-tile"><Icon size={19} aria-hidden="true" /></span><h3>{category.name}</h3></div>
                <TechBadges items={category.skills} label={category.name} />
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
