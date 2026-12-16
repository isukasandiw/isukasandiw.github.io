import { Award, GraduationCap, School } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import TechBadges from "@/components/ui/TechBadges";
import { education } from "@/data/education";

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" tabIndex={-1} className="portfolio-section">
      <Container className="section-reveal">
        <SectionHeading id="education-heading" title="Education" />
        <div className="education-grid">
          {education.map((item) => {
            const Icon = item.distinction ? GraduationCap : School;
            return (
              <article key={item.institution} className={`portfolio-card education-card ${item.distinction ? "education-card--primary" : ""}`}>
                <div className="card-topline">
                  <span className="icon-tile"><Icon size={23} aria-hidden="true" /></span>
                  <p className="date-label">{item.period}</p>
                </div>
                <h3>{item.institution}</h3>
                <p className="card-description">{item.qualification}</p>
                <dl className="education-stats">
                  {item.facts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                </dl>
                {item.distinction && (
                  <div className="education-distinction">
                    <Award size={21} aria-hidden="true" />
                    <div><h4>{item.distinction.title}</h4><p>{item.distinction.detail}</p></div>
                  </div>
                )}
                {item.subjects && <TechBadges items={item.subjects} label="Advanced Level subject results" />}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
