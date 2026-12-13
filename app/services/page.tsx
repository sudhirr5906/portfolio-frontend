import type { Metadata } from "next";
import { PortfolioSectionPage } from "@/components/common/PortfolioSectionPage";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-stack web development, Next.js architecture, REST APIs, and admin dashboards.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PortfolioSectionPage
      render={(portfolio) => (
        <>
          <ServicesSection services={portfolio.services} />
          <TestimonialsSection testimonials={portfolio.testimonials} />
        </>
      )}
    />
  );
}
