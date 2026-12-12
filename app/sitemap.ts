import type { MetadataRoute } from "next";
import { DIVISIONS, SITE_URL } from "@/lib/company";
import { LEGAL_DOCS, LEGAL_META } from "@/lib/legal";

// Public pages for search engines. Account, sign-in and API addresses are left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    ...DIVISIONS.map((d) => page(d.href, 0.9, "weekly")),
    page("/shop", 0.8, "weekly"),
    page("/about", 0.7),
    page("/team", 0.6),
    page("/gallery", 0.5, "weekly"),
    page("/reviews", 0.5, "weekly"),
    page("/contact", 0.7),
    page("/appointments", 0.7),
    page("/help", 0.5),
    page("/careers", 0.3),
    page("/legal", 0.4, "yearly"),
    page("/legal/licences", 0.3, "yearly"),
    page("/legal/regulatory-information", 0.3, "yearly"),
    ...LEGAL_DOCS.map((d) => ({ ...page(`/legal/${d.slug}`, 0.3, "yearly"), lastModified: d.lastUpdated ?? LEGAL_META.lastUpdated })),
  ];
}
