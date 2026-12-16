import { Users } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { leadership } from "@/data/background";

export default function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className="portfolio-section">
      <Container className="section-reveal">
        <SectionHeading id="leadership-heading" title="Leadership & volunteering" />
        <ul className="leadership-grid">
          {leadership.map(({ role, organization, affiliation, period }) => (
            <li key={role} className="portfolio-card leadership-card">
              <span className="icon-tile"><Users size={20} aria-hidden="true" /></span>
              <p className="date-label">{period}</p>
              <h3>{role}</h3>
              <p className="card-description">{organization}</p>
              {affiliation && <p className="card-description">{affiliation}</p>}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
