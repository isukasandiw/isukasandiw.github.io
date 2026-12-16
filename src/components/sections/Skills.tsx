import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { skills } from "@/data/skills";

export default function Skills() {
  return <section id="skills" aria-labelledby="skills-heading" className="portfolio-section"><Container>
    <SectionHeading id="skills-heading" title="Technical Skills" description="Technologies and tools, organized by category." />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{skills.map((category) => <article key={category.id} className="portfolio-card">
      <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
      {category.skills.length ? <ul className="mt-4 space-y-2 text-text-secondary">{category.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul> : <p className="mt-4 text-text-secondary">Skills — to be added</p>}
    </article>)}</div>
  </Container></section>;
}
