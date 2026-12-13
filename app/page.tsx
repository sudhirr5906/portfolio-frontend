import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ErrorState } from "@/components/ui/FeedbackStates";
import { getPortfolioData } from "@/services/portfolioService";

export const revalidate = 60;

export default async function HomePage() {
  let portfolio;
  try {
    portfolio = await getPortfolioData();
  } catch {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24">
        <ErrorState
          title="Portfolio temporarily unavailable"
          message="Could not connect to the portfolio API server. Please ensure the backend service is running."
        />
      </div>
    );
  }

  if (!portfolio.profile) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24">
        <ErrorState
          title="Portfolio profile not configured"
          message="Seed the database or configure your profile in the Admin Dashboard."
        />
      </div>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.profile.fullName,
    jobTitle: portfolio.profile.headline,
    description: portfolio.profile.shortBio,
    email: portfolio.profile.email || undefined,
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    sameAs: Object.values(portfolio.profile.socialLinks || {}).filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection profile={portfolio.profile} />
      <AboutSection profile={portfolio.profile} />
      <SkillsSection skills={portfolio.skills} />
      <ProjectsSection initialProjects={portfolio.projects} />
      <ExperienceSection experiences={portfolio.experiences} />
      <ServicesSection services={portfolio.services} />
      <TestimonialsSection testimonials={portfolio.testimonials} />
      <ContactSection profile={portfolio.profile} />
    </>
  );
}
