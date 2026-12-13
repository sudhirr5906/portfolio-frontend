import type { Metadata } from "next";
import { PortfolioSectionPage } from "@/components/common/PortfolioSectionPage";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore featured full-stack, Next.js, MERN, and backend engineering projects.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <PortfolioSectionPage
      render={(portfolio) => (
        <ProjectsSection initialProjects={portfolio.projects} />
      )}
    />
  );
}
