import { cache } from "react";
import {
  ContactFormPayload,
  PaginationMeta,
  PortfolioPayload,
  Project,
  SiteSettings,
} from "@/types/portfolio";
import { apiRequest } from "./apiClient";

export const getPortfolioData = cache(async (): Promise<PortfolioPayload> => {
  const res = await apiRequest<PortfolioPayload>("/portfolio", {
    revalidate: 30,
  });
  return res.data;
});

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const res = await apiRequest<{ settings: SiteSettings | null }>("/settings", {
    revalidate: 60,
  });
  return res.data.settings;
}

export async function getProjects(params: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
  signal?: AbortSignal;
}): Promise<{ projects: Project[]; pagination: PaginationMeta }> {
  const searchParams = new URLSearchParams();
  if (params.category && params.category !== "all") {
    searchParams.set("category", params.category);
  }
  if (params.search?.trim()) {
    searchParams.set("search", params.search.trim());
  }
  if (params.page) {
    searchParams.set("page", String(params.page));
  }
  if (params.limit) {
    searchParams.set("limit", String(params.limit));
  }

  const queryString = searchParams.toString();
  const res = await apiRequest<{
    projects: Project[];
    pagination: PaginationMeta;
  }>(`/projects${queryString ? `?${queryString}` : ""}`, {
    signal: params.signal,
    cache: "no-store",
  });
  return res.data;
}

export const getProjectBySlug = cache(
  async (
    slug: string
  ): Promise<{ project: Project; relatedProjects: Project[] }> => {
    const res = await apiRequest<{
      project: Project;
      relatedProjects: Project[];
    }>(`/projects/${encodeURIComponent(slug)}`, {
      revalidate: 30,
    });
    return res.data;
  }
);

export async function submitContactForm(
  payload: ContactFormPayload
): Promise<{ message: string }> {
  const res = await apiRequest<unknown>("/contact", {
    method: "POST",
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  return { message: res.message };
}
