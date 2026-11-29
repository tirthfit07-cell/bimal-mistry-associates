import type { MetadataRoute } from "next";
import { getActiveServices, getContent } from "@/content/site";
import { getBaseUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const content = getContent("en");
  const services = getActiveServices("en");
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/team",
    "/knowledge",
    "/resources",
    "/contact",
    "/book-consultation",
    "/privacy-policy",
    "/disclaimer",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articleEntries: MetadataRoute.Sitemap =
    content.knowledgePage.articles.map((article) => ({
      url: `${baseUrl}/knowledge/${article.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  return [...staticEntries, ...serviceEntries, ...articleEntries];
}
