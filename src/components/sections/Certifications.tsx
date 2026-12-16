import { ArrowUpRight, BadgeCheck, BookOpen } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { training } from "@/data/background";
import { links } from "@/data/links";

export default function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-heading" className="portfolio-section">
      <Container className="section-reveal">
        <SectionHeading id="certifications-heading" title="Certifications & training" />
        <ul className="training-grid">
          {training.map(({ id, title, provider, ongoing }) => {
            const url = links.credentials[id];
            const Icon = ongoing ? BookOpen : BadgeCheck;
            return (
              <li key={id} className="portfolio-card training-card">
                <span className="icon-tile"><Icon size={21} aria-hidden="true" /></span>
                <div>
                  <h3>{title}</h3>
                  <p className="card-description">{provider}</p>
                  {ongoing && <span className="training-status"><span className="status-dot" aria-hidden="true" />Ongoing training</span>}
                  {url && <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">View credential <ArrowUpRight size={16} aria-hidden="true" /></a>}
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
