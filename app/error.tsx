"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ui/FeedbackStates";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Frontend route error:", error.message);
  }, [error]);

  return (
    <div className="mx-auto max-w-xl px-4 py-24">
      <ErrorState
        title="Something went wrong"
        message="An unexpected error occurred while rendering this page."
        onRetry={reset}
      />
    </div>
  );
}
