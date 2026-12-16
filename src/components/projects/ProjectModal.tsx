import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import TechBadges from "@/components/ui/TechBadges";
import type { Project } from "@/types/portfolio";
import { ProjectLinks } from "./ProjectCard";

export default function ProjectModal({
  selection,
}: {
  selection: { project: Project; trigger: HTMLButtonElement } | null;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const project = selection?.project;

  useEffect(() => {
    const element = dialog.current;
    if (selection && element && !element.open) {
      element.showModal();
      element.scrollTop = 0;
      heading.current?.focus();
    }
  }, [selection]);

  function dismiss() {
    dialog.current?.close();
  }

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={() => selection?.trigger.focus({ preventScroll: true })}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      {project && (
        <div className="project-dialog__content">
          <div className="dialog-topline">
            <p className="date-label">{[project.type, project.period, project.status].filter(Boolean).join(" · ")}</p>
            <button type="button" onClick={dismiss} className="icon-button" aria-label="Close project details"><X size={21} aria-hidden="true" /></button>
          </div>
          <h2 id="project-dialog-title" ref={heading} tabIndex={-1}>{project.title}</h2>
          {project.subtitle && <p className="project-card__subtitle">{project.subtitle}</p>}
          <p className="card-description">{project.description}</p>
          <div className="dialog-section"><h3>Problem</h3><p>{project.problem}</p></div>
          <div className="dialog-section"><h3>Implementation</h3><p>{project.implementation}</p></div>
          <div className="dialog-section">
            <h3>{project.status === "Ongoing" ? "Research objectives" : "Contributions"}</h3>
            <ul className="contribution-list">{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="dialog-section"><h3>Technology stack</h3><TechBadges items={project.technologies} /></div>
          <div className="project-actions"><ProjectLinks project={project} /></div>
        </div>
      )}
    </dialog>
  );
}
