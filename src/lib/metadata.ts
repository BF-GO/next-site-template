import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { siteConfig, type AppLocale } from "@/config/site";

function normalizePath(pathname: string) {
  if (!pathname || pathname === "/") {
    return "";
  }

  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

export function getBaseUrl() {
  return new URL(siteConfig.url);
}

export function getLocalizedPath(locale: AppLocale, pathname = "/") {
  return `/${locale}${normalizePath(pathname)}`;
}

export function getAbsoluteUrl(pathname = "/") {
  return new URL(pathname, getBaseUrl()).toString();
}

export function buildPageMetadata({
  locale,
  title,
  description,
  pathname = "/",
}: {
  locale: AppLocale;
  title: string;
  description: string;
  pathname?: string;
}): Metadata {
  const localizedPath = getLocalizedPath(locale, pathname);
  const languages = Object.fromEntries(
    routing.locales.map((entry) => [
      entry,
      getAbsoluteUrl(getLocalizedPath(entry as AppLocale, pathname)),
    ]),
  );

  return {
    title,
    description,
    metadataBase: getBaseUrl(),
    alternates: {
      canonical: getAbsoluteUrl(localizedPath),
      languages,
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      description,
      url: getAbsoluteUrl(localizedPath),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
