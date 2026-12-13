import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <span className="font-mono text-sm font-semibold uppercase tracking-widest text-sky-500">
        404 — Not Found
      </span>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
        The page or project you are looking for does not exist or has been moved.
      </p>
      <div className="mt-6">
        <Button href="/">Return Home</Button>
      </div>
    </div>
  );
}
