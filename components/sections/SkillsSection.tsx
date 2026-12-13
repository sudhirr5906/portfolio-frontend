"use client";

import { useMemo, useState } from "react";
import { IconResolver } from "@/components/ui/IconResolver";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SKILL_CATEGORY_TABS } from "@/constants/navigation";
import { Skill } from "@/types/portfolio";

export function SkillsSection({ skills }: { skills: Skill[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredSkills = useMemo(() => {
    if (activeCategory === "all") return skills;
    return skills.filter((skill) => skill.category === activeCategory);
  }, [skills, activeCategory]);

  if (skills.length === 0) return null;

  return (
    <section
      id="skills"
      className="border-y border-slate-200/70 bg-slate-100/50 py-20 dark:border-slate-800/70 dark:bg-slate-950/50 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Technologies"
          subtitle="Production-tested tools and frameworks I use to architect reliable frontend and backend systems."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {SKILL_CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveCategory(tab.value)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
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

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill._id}
              className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-sky-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-400/50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 transition-colors group-hover:bg-sky-500 group-hover:text-white dark:text-sky-400 dark:group-hover:text-slate-950">
                  <IconResolver name={skill.icon} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {skill.name}
                  </p>
                  <p className="text-[11px] capitalize text-slate-500 dark:text-slate-400">
                    {skill.category}
                  </p>
                </div>
              </div>

              {skill.showProficiency && typeof skill.proficiency === "number" ? (
                <div className="mt-3">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-violet-500"
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
