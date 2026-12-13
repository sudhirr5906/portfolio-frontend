import type { Metadata } from "next";
import { PortfolioSectionPage } from "@/components/common/PortfolioSectionPage";
import { ContactSection } from "@/components/sections/ContactSection";
import { ErrorState } from "@/components/ui/FeedbackStates";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch for full-stack web development, consulting, or collaboration.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PortfolioSectionPage
      render={(portfolio) =>
        portfolio.profile ? (
          <ContactSection profile={portfolio.profile} />
        ) : (
          <div className="mx-auto max-w-2xl px-4 py-24">
            <ErrorState
              title="Contact unavailable"
              message="Configure your profile contact details in the Admin Dashboard."
            />
          </div>
        )
      }
    />
  );
}
