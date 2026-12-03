import type { Metadata } from "next";
import { ProjectsAccordion } from "@/components/ProjectsAccordion";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Systems, backends, and ML pipelines built by Subhayu Sengupta: BadBT, PixelParse, and F1-ML.",
};

export default function ProjectsPage() {
  return (
    <>
      <header className="page-header">
        <h1>Projects</h1>
        <p className="page-lead">
          Systems, backends, and ML pipelines I&apos;ve built.
        </p>
      </header>

      <ProjectsAccordion projects={PROJECTS} />
    </>
  );
}
