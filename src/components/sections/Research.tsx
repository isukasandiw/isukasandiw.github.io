import { ArrowUpRight, BookOpen, FlaskConical } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { publication } from "@/data/background";
import { links } from "@/data/links";
import { projects } from "@/data/projects";

export default function Research() {
  const research = projects.find(({ id }) => id === "emergent-behaviours");

  return (
    <section id="research" aria-labelledby="research-heading" className="portfolio-section">
      <Container className="section-reveal">
        <SectionHeading id="research-heading" title="Research & publications" />
        <div className="research-grid">
          {research && (
            <article className="portfolio-card research-card">
              <span className="icon-tile"><FlaskConical size={21} aria-hidden="true" /></span>
              <div>
                <p className="eyebrow">Ongoing final-year research</p>
                <h3>{research.title}</h3>
                <p className="organization">University of Moratuwa</p>
                <p className="card-description">Examining how communication topologies influence biased consensus, and exploring mitigation mechanisms for more reliable collective decisions.</p>
              </div>
            </article>
          )}
          <article className="portfolio-card research-card">
            <span className="icon-tile"><BookOpen size={21} aria-hidden="true" /></span>
            <div>
              <p className="eyebrow">Symposium publication</p>
              <h3>{publication.title}</h3>
              <p className="organization">{publication.venue}</p>
              <p className="card-description">{publication.institution}</p>
              {links.publication && <a className="text-link" href={links.publication} target="_blank" rel="noopener noreferrer">Read publication <ArrowUpRight size={16} aria-hidden="true" /></a>}
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
