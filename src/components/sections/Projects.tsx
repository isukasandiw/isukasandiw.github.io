import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export default function Projects() {
  return <section id="projects" aria-labelledby="projects-heading" className="portfolio-section bg-background-secondary"><Container>
    <SectionHeading id="projects-heading" title="Projects" description="Academic and independent work." />
    <div className="grid gap-5 md:grid-cols-2">{projects.map((project) => <article key={project.id} className="portfolio-card">
      <p className="text-sm font-medium text-accent-secondary">{project.category === "academic" ? "Academic" : "Non-academic"}</p>
      <h3 className="mt-3 text-lg font-semibold text-foreground">{project.title}</h3>
      <p className="mt-3 leading-relaxed text-text-secondary">{project.description}</p>
      {project.technologies.length ? <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">{project.technologies.map((tech) => <li key={tech} className="rounded-md border border-border bg-surface-elevated px-3 py-1 text-sm text-text-secondary">{tech}</li>)}</ul> : <p className="mt-5 text-sm text-text-secondary">Technologies — to be added</p>}
      {project.url && <a href={project.url} className="text-link mt-5 inline-block">View project</a>}
    </article>)}</div>
  </Container></section>;
}
