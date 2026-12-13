import type { Metadata } from "next";
import { PortfolioSectionPage } from "@/components/common/PortfolioSectionPage";
import { AboutSection } from "@/components/sections/AboutSection";
import { ErrorState } from "@/components/ui/FeedbackStates";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About",
  description:
    "Engineering background, development approach, career focus, and experience statistics.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PortfolioSectionPage
      render={(portfolio) =>
        portfolio.profile ? (
          <AboutSection profile={portfolio.profile} />
        ) : (
          <div className="mx-auto max-w-2xl px-4 py-24">
            <ErrorState
              title="Profile not configured"
              message="Configure your developer profile in the Admin Dashboard."
            />
          </div>
        )
      }
    />
  );
}
