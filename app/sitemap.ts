import type { MetadataRoute } from "next";
import { NAV_ITEMS } from "@/constants/navigation";
import { getProjects } from "@/services/portfolioService";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes: MetadataRoute.Sitemap = NAV_ITEMS.map((item) => ({
    url: item.href === "/" ? SITE_URL : `${SITE_URL}${item.href}`,
    lastModified: new Date(),
    changeFrequency: item.href === "/" ? "weekly" : "monthly",
    priority: item.href === "/" ? 1 : 0.85,
  }));

  try {
    const data = await getProjects({ limit: 50 });
    for (const project of data.projects) {
      routes.push({
        url: `${SITE_URL}/projects/${project.slug}`,
        lastModified: new Date(project.createdAt),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  } catch {
    // Return static routes if backend is unreachable during build
  }

  return routes;
}
