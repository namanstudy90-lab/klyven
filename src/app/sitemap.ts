import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = "https://klyven.qzz.io";

export default function sitemap(): MetadataRoute.Sitemap {
  // Keep lastModified stable so crawlers trust it (bump per page when content changes).
  const siteUpdated = new Date("2027-01-01T00:00:00.000Z");
  const teamUpdated = new Date("2027-01-01T12:00:00.000Z");
  return [
    { url: `${siteUrl}/`, lastModified: siteUpdated, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/classsync/`, lastModified: siteUpdated, changeFrequency: "weekly", priority: 1.0 },
    { url: `${siteUrl}/about/`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/team/`, lastModified: teamUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/contact/`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.6 },
  ];
}
