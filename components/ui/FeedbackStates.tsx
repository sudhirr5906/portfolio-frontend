"use client";

import { AlertTriangle, CheckCircle2, FolderOpen, Info, Loader2, X } from "lucide-react";
import { useUiStore } from "@/store/themeStore";

export function LoadingSpinner({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2.5 py-8 text-slate-600 dark:text-slate-400">
      <Loader2 className="h-5 w-5 animate-spin text-sky-500" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

export function SkeletonLoader({ className = "h-32 w-full" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-2xl bg-slate-200/80 dark:bg-slate-800/70 ${className}`}
    />
  );
}

export function ErrorState({
  title = "Something went wrong",
  message = "We could not load this content right now.",
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-8 text-center">
      <AlertTriangle className="mx-auto h-9 w-9 text-rose-500" />
      <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
        {message}
      </p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500 transition-colors"
        >
          Try Again
        </button>
      ) : null}
    </div>
  );
}

export function EmptyState({
  title = "No items found",
  description = "Try adjusting your filters or check back later.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-10 text-center">
      <FolderOpen className="mx-auto h-9 w-9 text-slate-400" />
      <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}

export function ToastContainer() {
  const { toasts, removeToast } = useUiStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full px-4 sm:px-0"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === "success"
            ? CheckCircle2
            : toast.type === "error"
            ? AlertTriangle
            : Info;
        const tone =
          toast.type === "success"
            ? "border-emerald-500/30 bg-emerald-950/90 text-emerald-100"
            : toast.type === "error"
            ? "border-rose-500/30 bg-rose-950/90 text-rose-100"
            : "border-sky-500/30 bg-slate-900/95 text-slate-100";

        return (
          <div
            key={toast.id}
            className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg backdrop-blur-md ${tone}`}
          >
            <Icon className="h-5 w-5 shrink-0 mt-0.5" />
            <p className="text-sm flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              className="opacity-70 hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
