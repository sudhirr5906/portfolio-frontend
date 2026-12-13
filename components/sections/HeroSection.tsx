"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Globe,
  Linkedin,
  Mail,
  Sparkles,
  Twitter,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Profile } from "@/types/portfolio";
import { getSafeExternalUrl } from "@/utils/formatters";

export function HeroSection({ profile }: { profile: Profile }) {
  const titles =
    profile.rotatingTitles?.length > 0
      ? profile.rotatingTitles
      : [profile.headline];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    if (titles.length <= 1) return;
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [titles.length]);

  const statusColor =
    profile.availabilityStatus === "available"
      ? "bg-emerald-500"
      : profile.availabilityStatus === "busy"
      ? "bg-amber-500"
      : "bg-slate-400";

  const safeResumeUrl = getSafeExternalUrl(profile.resume?.url);

  const socials = [
    { label: "GitHub", href: getSafeExternalUrl(profile.socialLinks?.github), Icon: Github },
    { label: "LinkedIn", href: getSafeExternalUrl(profile.socialLinks?.linkedin), Icon: Linkedin },
    { label: "Twitter", href: getSafeExternalUrl(profile.socialLinks?.twitter), Icon: Twitter },
    { label: "Website", href: getSafeExternalUrl(profile.socialLinks?.website), Icon: Globe },
  ].filter((item): item is { label: string; href: string; Icon: typeof Github } => Boolean(item.href));

  return (
    <section
      id="home"
      className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [background-size:28px_28px] opacity-60 dark:opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-sky-500/15 via-violet-500/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white/80 px-4 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
            <span className="relative flex h-2.5 w-2.5">
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${statusColor}`}
              />
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${statusColor}`}
              />
            </span>
            <span>{profile.availabilityText}</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-sky-500 to-violet-500 bg-clip-text text-transparent">
              {profile.fullName}
            </span>
          </h1>

          <div className="mt-4 flex h-9 items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={titles[titleIndex]}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="flex items-center gap-2 font-mono text-base font-medium text-sky-600 dark:text-sky-400 sm:text-lg"
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                {titles[titleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            {profile.shortBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button href="/projects" size="lg">
              View My Work
              <ArrowRight className="h-4 w-4" />
            </Button>

            {safeResumeUrl ? (
              <Button
                href={safeResumeUrl}
                external
                variant="outline"
                size="lg"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </Button>
            ) : null}

            <Button href="/contact" variant="ghost" size="lg">
              <Mail className="h-4 w-4" />
              Contact Me
            </Button>
          </div>

          {socials.length > 0 ? (
            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Connect
              </span>
              <span className="h-px w-8 bg-slate-300 dark:bg-slate-800" />
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/70 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-sky-500 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-sky-400 dark:hover:text-sky-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          ) : null}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-sky-500/30 via-violet-500/20 to-emerald-500/20 blur-xl" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-3 shadow-2xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
              {profile.avatar?.url ? (
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                  <Image
                    src={profile.avatar.url}
                    alt={profile.avatar.alt || profile.fullName}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 384px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/4.3] w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-center">
                  <span className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-violet-500 text-3xl font-bold text-white shadow-lg">
                    {profile.fullName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                  <p className="mt-5 text-base font-semibold text-white">
                    {profile.fullName}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {profile.headline}
                  </p>
                </div>
              )}

              <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-xs dark:bg-slate-800/70">
                <span className="font-medium text-slate-600 dark:text-slate-300">
                  {profile.location || "Remote Worldwide"}
                </span>
                <span className="font-mono font-semibold text-sky-600 dark:text-sky-400">
                  {profile.stats?.yearsOfExperience || 0}+ yrs exp
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
