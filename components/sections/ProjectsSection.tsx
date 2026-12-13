"use client";

import { Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Button } from "@/components/ui/Button";
import {
  EmptyState,
  ErrorState,
  SkeletonLoader,
} from "@/components/ui/FeedbackStates";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECT_CATEGORY_TABS } from "@/constants/navigation";
import { getProjects } from "@/services/portfolioService";
import { Project } from "@/types/portfolio";

export function ProjectsSection({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [category, setCategory] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(initialProjects.length >= 6);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const isFirstRender = useRef(true);

  const fetchFilteredProjects = async (
    nextCategory: string,
    nextSearch: string,
    nextPage: number,
    append: boolean,
    signal?: AbortSignal
  ) => {
    try {
      setError(null);
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const data = await getProjects({
        category: nextCategory,
        search: nextSearch,
        page: nextPage,
        limit: 6,
        signal,
      });

      setProjects((prev) =>
        append ? [...prev, ...data.projects] : data.projects
      );
      setHasMore(data.pagination.currentPage < data.pagination.totalPages);
      setPage(data.pagination.currentPage);
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setError("Could not load projects right now.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetchFilteredProjects(category, search, 1, false, controller.signal);
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [category, search]);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Production applications, architectures, and case studies built with modern full-stack technologies."
        />

        {/* Filter & Search Bar */}
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORY_TABS.map((tab) => {
              const active = category === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setCategory(tab.value)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "bg-sky-600 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <SkeletonLoader className="h-96 w-full" />
            <SkeletonLoader className="h-96 w-full" />
            <SkeletonLoader className="h-96 w-full" />
          </div>
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={() => fetchFilteredProjects(category, search, 1, false)}
          />
        ) : projects.length === 0 ? (
          <EmptyState
            title="No matching projects"
            description="Try selecting a different category or clearing your search query."
          />
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>

            {hasMore ? (
              <div className="mt-10 text-center">
                <Button
                  variant="outline"
                  onClick={() =>
                    fetchFilteredProjects(category, search, page + 1, true)
                  }
                  disabled={loadingMore}
                >
                  {loadingMore ? "Loading more..." : "Load More Projects"}
                </Button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}
