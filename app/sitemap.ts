import type { MetadataRoute } from "next";
import { getProperties, getServerDb } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const staticPages: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/properties", priority: 0.95, changeFrequency: "daily" },
  { path: "/residential-plots", priority: 0.9, changeFrequency: "daily" },
  { path: "/commercial-properties", priority: 0.85, changeFrequency: "daily" },
  { path: "/townships", priority: 0.85, changeFrequency: "weekly" },
  { path: "/investment-calculator", priority: 0.75, changeFrequency: "monthly" },
  { path: "/investment-guide", priority: 0.75, changeFrequency: "monthly" },
  { path: "/knowledge-hub", priority: 0.8, changeFrequency: "daily" },
  { path: "/knowledge-hub/news", priority: 0.65, changeFrequency: "daily" },
  { path: "/knowledge-hub/guides", priority: 0.65, changeFrequency: "weekly" },
  { path: "/knowledge-hub/investment", priority: 0.65, changeFrequency: "weekly" },
  { path: "/knowledge-hub/legal", priority: 0.65, changeFrequency: "weekly" },
  { path: "/township-documents", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" },
  { path: "/terms-of-service", priority: 0.2, changeFrequency: "yearly" },
  { path: "/privacy-policy.html", priority: 0.2, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = staticPages.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }));

  try {
    const properties = await getProperties();
    for (const property of properties) {
      if (property.is_demo) continue;
      const record = property as typeof property & { updated_at?: string; created_at?: string };
      const modified = record.updated_at || record.created_at;
      entries.push({
        url: `${SITE_URL}/property/${encodeURIComponent(property.id)}`,
        changeFrequency: "weekly",
        priority: 0.8,
        ...(modified && !Number.isNaN(Date.parse(modified)) ? { lastModified: new Date(modified) } : {}),
      });
    }
  } catch {
    // A temporary database issue should not make the sitemap itself unavailable.
  }

  try {
    const serverDb = getServerDb();
    if (serverDb) {
      const { data } = await serverDb
        .from("knowledge_articles")
        .select("slug,published_at")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(5000);

      for (const article of data ?? []) {
        if (!article.slug) continue;
        const modified = article.published_at ? new Date(article.published_at) : undefined;
        entries.push({
          url: `${SITE_URL}/knowledge-hub/article/${encodeURIComponent(article.slug)}`,
          changeFrequency: "monthly",
          priority: 0.6,
          ...(modified && !Number.isNaN(modified.getTime()) ? { lastModified: modified } : {}),
        });
      }
    }
  } catch {
    // Published articles are added when the content database is reachable.
  }

  return entries;
}
