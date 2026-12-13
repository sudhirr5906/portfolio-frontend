import { Compass, Layers, Target } from "lucide-react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Profile } from "@/types/portfolio";

export function AboutSection({ profile }: { profile: Profile }) {
  const stats = [
    {
      label: "Years of Experience",
      value: `${profile.stats?.yearsOfExperience ?? 0}+`,
    },
    {
      label: "Projects Completed",
      value: `${profile.stats?.projectsCompleted ?? 0}+`,
    },
    {
      label: "Technologies Worked With",
      value: `${profile.stats?.technologiesCount ?? 0}+`,
    },
    {
      label: "Happy Clients",
      value: `${profile.stats?.happyClients ?? 0}+`,
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={profile.aboutTitle || "Engineering software with clarity"}
          subtitle="A closer look at my engineering background, architecture mindset, and what drives my work."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 sm:p-8">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Background
              </h3>
              <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
                {profile.aboutDescription || profile.shortBio}
              </p>

              {profile.developmentApproach ? (
                <div className="mt-6 border-t border-slate-200/80 pt-6 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <Layers className="h-4 w-4 text-sky-500" />
                    Development Approach
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {profile.developmentApproach}
                  </p>
                </div>
              ) : null}

              {profile.careerObjectives ? (
                <div className="mt-6 border-t border-slate-200/80 pt-6 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <Target className="h-4 w-4 text-violet-500" />
                    Career Focus
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {profile.careerObjectives}
                  </p>
                </div>
              ) : null}
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {profile.avatar?.url ? (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                  <Image
                    src={profile.avatar.url}
                    alt={profile.avatar.alt || profile.fullName}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-transform hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <p className="text-3xl font-bold tracking-tight text-sky-600 dark:text-sky-400">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {profile.technicalInterests?.length > 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                  <Compass className="h-4 w-4 text-sky-500" />
                  Technical Interests
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.technicalInterests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
