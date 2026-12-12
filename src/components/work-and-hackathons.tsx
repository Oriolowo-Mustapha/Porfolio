"use client";

import { useCallback, useState } from "react";

import { HackathonsSection } from "@/components/about-sections";
import { ProjectDossierModal } from "@/components/project-dossier-modal";
import { WorkShowcase } from "@/components/work-showcase";
import { showcaseProjects, type Project } from "@/lib/projects";

/**
 * Shared client shell connecting the swipeable Work folio and Hackathons
 * ledger to a single floating Editorial Book-Leaf Case Study Modal.
 */
export function WorkAndHackathons() {
  const [selected, setSelected] = useState<Project | null>(null);

  const handleOpen = useCallback((project: Project) => {
    setSelected(project);
  }, []);

  const handleClose = useCallback(() => {
    setSelected(null);
  }, []);

  const handleNavigate = useCallback(
    (dir: 1 | -1) => {
      if (!selected) return;
      const idx = showcaseProjects.findIndex((p) => p.slug === selected.slug);
      if (idx === -1) return;
      setSelected(
        showcaseProjects[
          (idx + dir + showcaseProjects.length) % showcaseProjects.length
        ],
      );
    },
    [selected],
  );

  return (
    <>
      <WorkShowcase onOpenCaseStudy={handleOpen} />
      <HackathonsSection onOpenCaseStudy={handleOpen} />
      <ProjectDossierModal
        project={selected}
        onClose={handleClose}
        onNavigate={handleNavigate}
      />
    </>
  );
}
