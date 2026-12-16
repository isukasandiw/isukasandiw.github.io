"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { Project } from "@/types/portfolio";
import ProjectCard, { ProjectPreview } from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  const [detail, setDetail] = useState<{ project: Project; trigger: HTMLButtonElement } | null>(null);
  const carousel = useRef<HTMLDivElement>(null);
  const startTouch = useRef<{ x: number; y: number } | null>(null);
  const lastSwipe = useRef(0);

  const total = projects.length;
  const middle = Math.floor(total / 2);

  function step(direction: -1 | 1) {
    setActive((index) => (index + direction + total) % total);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      if (event.target instanceof HTMLElement && event.target.closest(".project-slot")) {
        carousel.current?.focus({ preventScroll: true });
      }
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  function onTouchStart(event: TouchEvent) {
    const touch = event.touches[0];
    startTouch.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }

  function onTouchEnd(event: TouchEvent) {
    const start = startTouch.current;
    const touch = event.changedTouches[0];
    startTouch.current = null;
    if (!start || !touch || event.touches.length) return;
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
      lastSwipe.current = Date.now();
      step(deltaX < 0 ? 1 : -1);
    }
  }

  return (
    <>
      <div
        ref={carousel}
        className="carousel"
        role="group"
        aria-roledescription="carousel"
        aria-label="Featured projects"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <div
          className="carousel-stage"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onTouchCancel={() => { startTouch.current = null; }}
          onClickCapture={(event) => {
            if (Date.now() - lastSwipe.current < 350) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        >
          {projects.map((project, index) => {
            // Shortest signed distance keeps adjacent cards adjacent at both ends of the list.
            const offset = ((index - active + middle + total) % total) - middle;
            const selected = offset === 0;
            return (
              <div
                key={project.id}
                className="project-slot"
                data-offset={offset}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${total}`}
                inert={Math.abs(offset) > 2}
              >
                <ProjectCard
                  project={project}
                  active={selected}
                  onDetails={(trigger) => setDetail({ project, trigger })}
                />
                {!selected && (
                  <ProjectPreview
                    project={project}
                    onSelect={() => {
                      carousel.current?.focus({ preventScroll: true });
                      setActive(index);
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
        <div className="carousel-controls">
          <button type="button" className="icon-button" onClick={() => step(-1)} aria-label="Previous project"><ChevronLeft size={21} aria-hidden="true" /></button>
          <div className="carousel-pagination" role="group" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button key={project.id} type="button" aria-label={`Show ${project.title}`} aria-current={index === active ? "true" : undefined} onClick={() => setActive(index)}>
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
          <button type="button" className="icon-button" onClick={() => step(1)} aria-label="Next project"><ChevronRight size={21} aria-hidden="true" /></button>
        </div>
        <p className="sr-only" role="status">Project {active + 1} of {total}: {projects[active].title}</p>
      </div>
      <ProjectModal selection={detail} />
    </>
  );
}
