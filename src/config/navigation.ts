import { routeConfig, type RouteKey } from "./routes";

export const siteNavigation: Array<{
  href: (typeof routeConfig)[RouteKey];
  labelKey: RouteKey;
}> = [
  { href: routeConfig.home, labelKey: "home" },
  { href: routeConfig.about, labelKey: "about" },
  { href: routeConfig.features, labelKey: "features" },
  { href: routeConfig.pricing, labelKey: "pricing" },
  { href: routeConfig.blog, labelKey: "blog" },
  { href: routeConfig.contacts, labelKey: "contacts" },
];
