import { ArrowUpRight, ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import TechBadges from "@/components/ui/TechBadges";
import { experience } from "@/data/experience";
import { links } from "@/data/links";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" tabIndex={-1} className="portfolio-section">
      <Container className="section-reveal">
        <SectionHeading id="experience-heading" title="Experience" description="Building software in industry and mentoring student engineering teams." />
        <ol className="experience-timeline">
          {experience.map((item) => (
            <li key={item.id} className="timeline-entry">
              <div className="timeline-date">
                <p className="date-label">{item.period}</p>
                {item.location && <p>{item.location}</p>}
              </div>
              <article className="portfolio-card experience-card">
                <p className="organization">
                  {item.id === "certdirectory" ? (
                    <a className="text-link" href={links.certDirectory} target="_blank" rel="noopener noreferrer">
                      {item.organization} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ) : item.organization}
                </p>
                <h3>{item.role}</h3>
                {item.summary && <p className="card-description">{item.summary}</p>}
                {item.contributions && <ul className="contribution-list">{item.contributions.map((item) => <li key={item}>{item}</li>)}</ul>}
                <TechBadges items={item.technologies} />
                {item.initiatives && (
                  <details className="experience-details">
                    <summary>Explore internship contributions <ChevronDown size={17} aria-hidden="true" /></summary>
                    <div className="initiative-grid">
                      {item.initiatives.map(({ title, description }) => (
                        <div key={title}><h4>{title}</h4><p className="card-description">{description}</p></div>
                      ))}
                    </div>
                  </details>
                )}
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
