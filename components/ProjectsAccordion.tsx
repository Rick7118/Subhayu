"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/data/projects";

interface ProjectsAccordionProps {
  projects: Project[];
}

/**
 * Expandable architecture rows for verified engineering projects with hash deep-linking.
 */
export function ProjectsAccordion({ projects }: ProjectsAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(() =>
    projects[0] ? [projects[0].id] : []
  );

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash || !projects.some((p) => p.id === hash)) return;

      window.requestAnimationFrame(() => {
        setOpenIds((prev) => (prev.includes(hash) ? prev : [...prev, hash]));
        const target = document.getElementById(hash);
        if (target) {
          const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches;
          target.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start",
          });
        }
      });
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [projects]);

  const toggleRow = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="acc-list">
      {projects.map((project) => {
        const isOpen = openIds.includes(project.id);
        const panelId = `project-panel-${project.id}`;
        const headingId = `project-${project.id}`;

        return (
          <article
            key={project.id}
            id={project.id}
            className="acc-row"
            data-open={isOpen}
          >
            <h2 id={headingId} className="acc-heading">
              <button
                type="button"
                className="acc-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleRow(project.id)}
              >
                <span className="acc-trigger-main">
                  <span className="acc-index" aria-hidden="true">
                    {project.index}
                  </span>
                  <span className="acc-title-group">
                    <span className="acc-title">{project.name}</span>
                    <span className="acc-pitch">{project.pitch}</span>
                  </span>
                </span>

                <span className="acc-trigger-meta">
                  <span className="acc-tag">{project.tag}</span>
                  <span className="acc-chevron" aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m4 6 4 4 4-4" />
                    </svg>
                  </span>
                </span>
              </button>
            </h2>

            <div id={panelId} className="acc-panel" role="region" aria-labelledby={headingId}>
              <div className="acc-panel-inner">
                <div className="acc-panel-content">
                  <ol
                    className="constellation"
                    aria-label={`${project.name} pipeline`}
                  >
                    {project.pipeline.map((step, index) => {
                      const isLast = index === project.pipeline.length - 1;
                      return (
                        <li key={step} className="constellation-item">
                          <span className="constellation-node">{step}</span>
                          {!isLast && (
                            <span
                              className="constellation-connector"
                              aria-hidden="true"
                            >
                              <span className="constellation-line" />
                              <span className="constellation-dot" />
                              <span className="constellation-line" />
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ol>

                  <p className="project-summary">{project.summary}</p>

                  <div className="acc-bottom">
                    <p className="project-stack">{project.stack.join(" · ")}</p>
                    <div className="project-links">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub <span aria-hidden="true">↗</span>
                        <span className="visually-hidden">
                          {" "}
                          (opens in a new tab)
                        </span>
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live <span aria-hidden="true">↗</span>
                          <span className="visually-hidden">
                            {" "}
                            (opens in a new tab)
                          </span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
