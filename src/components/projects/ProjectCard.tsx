import { ArrowUpRight, Braces, Network, PanelTop, Plane, ShoppingBag, Swords, Workflow } from "lucide-react";
import Button from "@/components/ui/Button";
import { GitHubIcon } from "@/components/ui/SocialLinks";
import TechBadges from "@/components/ui/TechBadges";
import { links } from "@/data/links";
import type { Project } from "@/types/portfolio";

const projectIcons = {
  agents: Network,
  logistics: Workflow,
  web: PanelTop,
  marketplace: ShoppingBag,
  interpreter: Braces,
  airline: Plane,
  game: Swords,
};

export function ProjectLinks({ project }: { project: Project }) {
  const urls = links.projects[project.id];

  return (
    <>
      {urls?.live && <Button variant="secondary" href={urls.live} external>Live website <ArrowUpRight size={16} aria-hidden="true" /></Button>}
      {urls?.github && <Button variant="secondary" href={urls.github} external><GitHubIcon /> GitHub</Button>}
    </>
  );
}

export function ProjectPreview({ project, onSelect }: { project: Project; onSelect: () => void }) {
  const Icon = projectIcons[project.visual];

  return (
    <button type="button" className="project-preview" tabIndex={-1} aria-label={`Select ${project.title}`} onClick={onSelect}>
      <span className="project-preview__content" aria-hidden="true">
        <span className="project-art__icon"><Icon size={25} strokeWidth={1.5} /></span>
        <span className="project-preview__category">{project.categories[0]}</span>
        <span className="project-preview__title">{project.title}</span>
      </span>
    </button>
  );
}

export default function ProjectCard({
  project, active, onDetails,
}: {
  project: Project;
  active: boolean;
  onDetails: (trigger: HTMLButtonElement) => void;
}) {
  const Icon = projectIcons[project.visual];

  return (
    <article className="project-card" inert={!active}>
      <div className="project-art" data-visual={project.visual}>
        <span className="project-art__orbit" aria-hidden="true" />
        <span className="project-art__icon"><Icon size={36} strokeWidth={1.5} aria-hidden="true" /></span>
        {project.status && <span className="project-status" data-status={project.status}><span className="status-dot" aria-hidden="true" />{project.status}</span>}
      </div>
      <div className="project-card__body">
        <p className="project-card__meta">{project.type && <><span>{project.type}</span><span aria-hidden="true">·</span></>}{project.period}</p>
        <h3>{project.title}</h3>
        {project.subtitle && <p className="project-card__subtitle">{project.subtitle}</p>}
        <p className="card-description">{project.description}</p>
        <p className="project-card__categories">{project.categories.join(" · ")}</p>
        <TechBadges items={project.technologies} />
        <div className="project-actions">
          <button type="button" className="button button--primary" onClick={(event) => onDetails(event.currentTarget)}>
            View Details <ArrowUpRight size={16} aria-hidden="true" />
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
