import { env } from "@/env";

export const locales = ["ru", "en"] as const;

export type AppLocale = (typeof locales)[number];

export const defaultLocale: AppLocale = "en";

export const siteConfig = {
  name: "Site Template",
  shortName: "Template",
  description:
    "Reusable Next.js starter with i18n, SEO, reusable UI primitives and external API integration patterns.",
  url: env.siteUrl,
  locales,
  defaultLocale,
} as const;
