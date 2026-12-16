import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import CopyEmail from "@/components/ui/CopyEmail";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialLinks from "@/components/ui/SocialLinks";
import { personal } from "@/data/personal";

export default function Contact({ cvUrl }: { cvUrl: string | null }) {
  const phone = process.env.PORTFOLIO_PUBLIC_PHONE?.trim();
  const mailto = `mailto:${personal.email}`;

  return (
    <section id="contact" aria-labelledby="contact-heading" tabIndex={-1} className="portfolio-section contact-section">
      <Container className="section-reveal">
        <div className="contact-panel">
          <div>
            <SectionHeading
              id="contact-heading"
              label="Contact"
              title="Let’s build something meaningful."
              description="Open to graduate software engineering opportunities, technical collaborations and conversations about backend systems, distributed architectures and intelligent software."
            />
            <div className="contact-actions">
              <Button href={mailto}><Mail size={17} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" /></Button>
              {cvUrl && <Button href={cvUrl} variant="secondary" download><Download size={17} aria-hidden="true" /> Download CV</Button>}
            </div>
          </div>
          <div className="contact-details">
            <p className="contact-name">{personal.name}</p>
            <p className="contact-location"><MapPin size={17} aria-hidden="true" /> {personal.location}</p>
            <div className="email-row"><a href={mailto}>{personal.email}</a><CopyEmail email={personal.email} /></div>
            {phone && <a className="text-link" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>}
            <SocialLinks showLabels />
          </div>
        </div>
      </Container>
    </section>
  );
}
