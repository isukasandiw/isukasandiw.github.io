import ProjectCarousel from "@/components/projects/ProjectCarousel";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" tabIndex={-1} className="portfolio-section projects-section">
      <Container className="section-reveal">
        <SectionHeading id="projects-heading" title="Featured projects" description="Work in distributed systems, full-stack engineering and multi-agent research." />
      </Container>
      <ProjectCarousel projects={projects} />
    </section>
  );
}
