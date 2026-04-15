import { routeConfig } from "@/config/routes";
import { siteNavigation } from "@/config/navigation";
import { locales } from "@/config/site";

export type SiteLocale = (typeof locales)[number];
export type NavigationItem = (typeof siteNavigation)[number];
export type SitePath = (typeof routeConfig)[keyof typeof routeConfig];
