import type { Metadata } from "next";
import { PortfolioSectionPage } from "@/components/common/PortfolioSectionPage";
import { SkillsSection } from "@/components/sections/SkillsSection";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills, frontend, backend, database, and developer tools.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <PortfolioSectionPage
      render={(portfolio) => <SkillsSection skills={portfolio.skills} />}
    />
  );
}
