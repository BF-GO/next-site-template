import type { MetadataRoute } from "next";
import { staticPagePaths } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { getAbsoluteUrl, getLocalizedPath } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return siteConfig.locales.flatMap((locale) =>
    staticPagePaths.map((pathname) => ({
      url: getAbsoluteUrl(getLocalizedPath(locale, pathname)),
      lastModified: now,
      changeFrequency: pathname === "/" ? "weekly" : "monthly",
      priority: pathname === "/" ? 1 : 0.7,
    })),
  );
}
