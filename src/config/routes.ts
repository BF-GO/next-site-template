export const routeConfig = {
  home: "/",
  about: "/about",
  features: "/features",
  pricing: "/pricing",
  blog: "/blog",
  contacts: "/contacts",
} as const;

export const staticPagePaths = Object.values(routeConfig);

export type RouteKey = keyof typeof routeConfig;
