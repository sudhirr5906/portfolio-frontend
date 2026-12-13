"use client";

import { ArrowUp, Github, Globe, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";
import { NAV_ITEMS } from "@/constants/navigation";
import { SocialLinks } from "@/types/portfolio";
import { getSafeExternalUrl } from "@/utils/formatters";

interface FooterProps {
  developerName: string;
  footerText?: string;
  copyrightText?: string;
  socialLinks?: SocialLinks;
}

export function Footer({
  developerName,
  footerText,
  copyrightText,
  socialLinks,
}: FooterProps) {
  const year = new Date().getFullYear();

  const socials = [
    { label: "GitHub", href: getSafeExternalUrl(socialLinks?.github), Icon: Github },
    { label: "LinkedIn", href: getSafeExternalUrl(socialLinks?.linkedin), Icon: Linkedin },
    { label: "Twitter", href: getSafeExternalUrl(socialLinks?.twitter), Icon: Twitter },
    { label: "Website", href: getSafeExternalUrl(socialLinks?.website), Icon: Globe },
  ].filter((s): s is { label: string; href: string; Icon: typeof Github } => Boolean(s.href));

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800/80 dark:bg-[#05080f]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          <div>
            <p className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {developerName}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {footerText ||
                "Building scalable full-stack web applications and developer tools."}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="text-sm text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-start gap-3 md:justify-end">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-sky-500 hover:text-sky-600 dark:border-slate-800 dark:text-slate-400 dark:hover:border-sky-400 dark:hover:text-sky-400"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-500 hover:text-sky-600 dark:border-slate-800 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-200/70 pt-6 text-xs text-slate-500 dark:border-slate-800/70 dark:text-slate-500 sm:flex-row">
          <p>
            © {year} {copyrightText || `${developerName}. All rights reserved.`}
          </p>
          <p>Engineered with Next.js, TypeScript &amp; Express</p>
        </div>
      </div>
    </footer>
  );
}
