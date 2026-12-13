import type { Metadata } from "next";
import { PortfolioSectionPage } from "@/components/common/PortfolioSectionPage";
import { ExperienceSection } from "@/components/sections/ExperienceSection";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work history, engineering roles, responsibilities, and technologies used.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <PortfolioSectionPage
      render={(portfolio) => (
        <ExperienceSection experiences={portfolio.experiences} />
      )}
    />
  );
}
