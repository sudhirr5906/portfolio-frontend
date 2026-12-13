import { ArrowUpRight, BookOpen, Github, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types/portfolio";
import { formatCategoryLabel, getSafeExternalUrl } from "@/utils/formatters";

export function ProjectCard({ project }: { project: Project }) {
  const safeLiveUrl = getSafeExternalUrl(project.liveUrl);
  const safeGithubUrl = getSafeExternalUrl(project.githubUrl);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/40 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-400/40">
      <Link
        href={`/projects/${project.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-800"
      >
        {project.thumbnail?.url ? (
          <Image
            src={project.thumbnail.url}
            alt={project.thumbnail.alt || project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-6 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
              {formatCategoryLabel(project.category)}
            </span>
            <p className="mt-2 line-clamp-2 text-lg font-bold text-white">
              {project.title}
            </p>
          </div>
        )}

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-lg bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            {formatCategoryLabel(project.category)}
          </span>
          {project.featured ? (
            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/90 px-2.5 py-1 text-[11px] font-semibold text-slate-950 backdrop-blur-md">
              <Star className="h-3 w-3 fill-current" />
              Featured
            </span>
          ) : null}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <Link href={`/projects/${project.slug}`}>
          <h3 className="text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.shortDescription}
        </p>

        {project.technologies?.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 ? (
              <span className="rounded-md px-1.5 py-0.5 text-[11px] text-slate-500">
                +{project.technologies.length - 5}
              </span>
            ) : null}
          </div>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-5 dark:border-slate-800/80">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Case Study
          </Link>

          {safeLiveUrl ? (
            <a
              href={safeLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}

          {safeGithubUrl ? (
            <a
              href={safeGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-400 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              <Github className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
