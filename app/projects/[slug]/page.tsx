import { ArrowLeft, ArrowUpRight, CheckCircle2, Github, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Button } from "@/components/ui/Button";
import { getProjectBySlug } from "@/services/portfolioService";
import { formatCategoryLabel, getSafeExternalUrl } from "@/utils/formatters";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { project } = await getProjectBySlug(slug);
    return {
      title: project.seo?.metaTitle || project.title,
      description: project.seo?.metaDescription || project.shortDescription,
      openGraph: {
        title: project.seo?.metaTitle || project.title,
        description: project.seo?.metaDescription || project.shortDescription,
        images: project.thumbnail?.url
          ? [{ url: project.thumbnail.url }]
          : undefined,
      },
    };
  } catch {
    return { title: "Project Not Found" };
  }
}

function DetailList({
  title,
  items,
  icon,
}: {
  title: string;
  items?: string[];
  icon?: React.ReactNode;
}) {
  if (!items || items.length === 0) return null;
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
      <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
        {icon}
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;

  let data;
  try {
    data = await getProjectBySlug(slug);
  } catch {
    notFound();
  }

  const { project, relatedProjects } = data;
  const safeLiveUrl = getSafeExternalUrl(project.liveUrl);
  const safeGithubUrl = getSafeExternalUrl(project.githubUrl);

  return (
    <article className="py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              {formatCategoryLabel(project.category)}
            </span>
            {project.featured ? (
              <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                Featured Case Study
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {safeLiveUrl ? (
              <Button href={safeLiveUrl} external>
                Visit Live Website
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            ) : null}
            {safeGithubUrl ? (
              <Button href={safeGithubUrl} external variant="outline">
                <Github className="h-4 w-4" />
                View Source Code
              </Button>
            ) : null}
          </div>
        </header>

        {project.thumbnail?.url ? (
          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-lg dark:border-slate-800 dark:bg-slate-900">
            <Image
              src={project.thumbnail.url}
              alt={project.thumbnail.alt || project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        ) : null}

        {/* Technologies */}
        {project.technologies?.length > 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Technologies Used
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-800 dark:border-slate-700/80 dark:bg-slate-800 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {/* Overview & Detailed Description */}
        {(project.overview || project.detailedDescription) ? (
          <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Project Overview
            </h2>
            {project.overview ? (
              <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                {project.overview}
              </p>
            ) : null}
            {project.detailedDescription ? (
              <p className="whitespace-pre-line leading-relaxed text-slate-600 dark:text-slate-400">
                {project.detailedDescription}
              </p>
            ) : null}
          </div>
        ) : null}

        {/* Problem & Solution */}
        {(project.problemStatement || project.solution) ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {project.problemStatement ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Problem Statement
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.problemStatement}
                </p>
              </div>
            ) : null}
            {project.solution ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Engineering Solution
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.solution}
                </p>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Lists: Objectives, Features, Challenges, Solutions, Results */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <DetailList title="Project Objectives" items={project.objectives} />
          <DetailList
            title="Key Features"
            items={project.features}
            icon={<CheckCircle2 className="h-5 w-5 text-emerald-500" />}
          />
          <DetailList
            title="Development Challenges"
            items={project.challenges}
            icon={<Wrench className="h-5 w-5 text-amber-500" />}
          />
          <DetailList
            title="Solutions Implemented"
            items={project.solutionsImplemented}
          />
        </div>

        {project.results && project.results.length > 0 ? (
          <div className="mt-6">
            <DetailList title="Project Results & Impact" items={project.results} />
          </div>
        ) : null}

        {/* Screenshots Gallery */}
        {project.gallery && project.gallery.length > 0 ? (
          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
              Screenshots Gallery
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {project.gallery.map((img, idx) => (
                <figure
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="relative aspect-[16/10] w-full bg-slate-100 dark:bg-slate-800">
                    <Image
                      src={img.url}
                      alt={img.alt || `${project.title} screenshot ${idx + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  {img.caption ? (
                    <figcaption className="px-4 py-2.5 text-xs text-slate-600 dark:text-slate-400">
                      {img.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </div>
        ) : null}

        {/* Related Projects */}
        {relatedProjects.length > 0 ? (
          <div className="mt-16 border-t border-slate-200 pt-12 dark:border-slate-800">
            <h2 className="mb-6 text-2xl font-bold text-slate-900 dark:text-white">
              Related Projects
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedProjects.map((rel) => (
                <ProjectCard key={rel._id} project={rel} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
