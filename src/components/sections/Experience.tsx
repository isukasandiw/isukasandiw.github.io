import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="portfolio-section bg-background">
      <Container>
        <SectionHeading id="experience-heading" title="Experience" description="Professional roles and contributions." />
        <div className="grid gap-5">
          {experience.map((item) => <article key={item.id} className="portfolio-card">
            <h3 className="text-lg font-semibold text-foreground">{item.role}</h3>
            <p className="mt-2 text-text-secondary">{item.organization}</p>
            <p className="mt-2 text-sm text-text-secondary">{item.period}</p>
            <p className="mt-4 leading-relaxed text-text-secondary">{item.description}</p>
          </article>)}
        </div>
      </Container>
    </section>
  );
}
