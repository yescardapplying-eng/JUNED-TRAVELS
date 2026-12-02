import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/content/business/site-config";
import { SERVICES_DATA } from "@/content/services/services-data";
import { FLEET_VEHICLES } from "@/content/fleet/fleet-data";
import { PUBLISHED_LOCATIONS } from "@/content/locations/local-areas-data";
import { PUBLISHED_ROUTES } from "@/content/routes/routes-data";
import { PUBLISHED_DESTINATIONS } from "@/content/destinations/destinations-data";
import { BLOG_ARTICLES } from "@/content/blogs/blogs-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain;
  const now = new Date("2026-12-02");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/fleet`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/destinations`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/locations`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/routes`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/gallery`, lastModified: now, changeFrequency: "monthly", priority: 0.65 },
    { url: `${base}/reviews`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/blogs`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/faqs`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms-and-conditions`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/cancellation-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES_DATA.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const fleetRoutes: MetadataRoute.Sitemap = FLEET_VEHICLES.map((v) => ({
    url: `${base}/fleet/${v.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const locationRoutes: MetadataRoute.Sitemap = PUBLISHED_LOCATIONS.filter(
    (l) => l.published
  ).map((l) => ({
    url: `${base}/locations/${l.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const routePages: MetadataRoute.Sitemap = PUBLISHED_ROUTES.filter(
    (r) => r.published
  ).map((r) => ({
    url: `${base}/routes/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const destinationRoutes: MetadataRoute.Sitemap = PUBLISHED_DESTINATIONS.filter(
    (d) => d.published
  ).map((d) => ({
    url: `${base}/destinations/${d.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((b) => ({
    url: `${base}/blogs/${b.slug}`,
    lastModified: new Date(b.publishedDate),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...fleetRoutes,
    ...locationRoutes,
    ...routePages,
    ...destinationRoutes,
    ...blogRoutes,
  ];
}
