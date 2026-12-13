import { Briefcase, ExternalLink, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Experience } from "@/types/portfolio";
import { formatDateRange, getSafeExternalUrl } from "@/utils/formatters";

export function ExperienceSection({
  experiences,
}: {
  experiences: Experience[];
}) {
  if (experiences.length === 0) return null;

  return (
    <section
      id="experience"
      className="border-y border-slate-200/70 bg-slate-100/50 py-20 dark:border-slate-800/70 dark:bg-slate-950/50 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Work Experience"
          subtitle="Roles where I architected systems, led delivery, and scaled production web applications."
        />

        <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-slate-300 dark:before:bg-slate-800 md:before:left-6">
          {experiences.map((exp) => (
            <div key={exp._id} className="relative pl-12 md:pl-16">
              <span className="absolute left-2 top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 border-sky-500 bg-white dark:bg-slate-950 md:left-4">
                {exp.isCurrent ? (
                  <span className="h-2 w-2 rounded-full bg-sky-500" />
                ) : null}
              </span>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {exp.position}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 font-medium text-sky-600 dark:text-sky-400">
                        <Briefcase className="h-4 w-4" />
                        {getSafeExternalUrl(exp.companyUrl) ? (
                          <a
                            href={getSafeExternalUrl(exp.companyUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            {exp.companyName}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          exp.companyName
                        )}
                      </span>
                      {exp.location ? (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {exp.location}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 sm:items-end">
                    <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                    </span>
                    <span className="text-xs capitalize text-slate-500">
                      {exp.employmentType}
                    </span>
                  </div>
                </div>

                {exp.responsibilities?.length > 0 ? (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {exp.technologies?.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
