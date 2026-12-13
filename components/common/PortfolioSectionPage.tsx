import { ReactNode } from "react";
import { ErrorState } from "@/components/ui/FeedbackStates";
import { getPortfolioData } from "@/services/portfolioService";
import { PortfolioPayload } from "@/types/portfolio";

export async function PortfolioSectionPage({
  render,
}: {
  render: (portfolio: PortfolioPayload) => ReactNode;
}) {
  let portfolio: PortfolioPayload;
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

  return <>{render(portfolio)}</>;
}
