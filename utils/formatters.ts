export function formatDateRange(
  startDate: string,
  endDate?: string | null,
  isCurrent?: boolean
): string {
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  });

  const start = formatter.format(new Date(startDate));
  if (isCurrent || !endDate) {
    return `${start} — Present`;
  }
  const end = formatter.format(new Date(endDate));
  return `${start} — ${end}`;
}

export function formatCategoryLabel(category: string): string {
  const map: Record<string, string> = {
    fullstack: "Full Stack",
    nextjs: "Next.js",
    mern: "MERN Stack",
    frontend: "Frontend",
    backend: "Backend",
    other: "Other",
  };
  return map[category] || category;
}

export function getSafeExternalUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}
