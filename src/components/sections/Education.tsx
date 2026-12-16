import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { education } from "@/data/education";

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="portfolio-section bg-background-secondary">
      <Container>
        <SectionHeading id="education-heading" title="Education" description="Academic background and qualifications." />
        <div className="grid gap-5">
          {education.map((item) => <article key={item.id} className="portfolio-card">
            <h3 className="text-lg font-semibold text-foreground">{item.qualification}</h3>
            <p className="mt-2 text-text-secondary">{item.institution}</p>
            <p className="mt-2 text-sm text-text-secondary">{item.period}</p>
            <p className="mt-4 leading-relaxed text-text-secondary">{item.description}</p>
          </article>)}
        </div>
      </Container>
    </section>
  );
}
