export const appLinks = {
  home: "/",
  properties: "/properties",
  property: (slug: string) => `/properties/${slug}`,
  stories: "/stories",
  story: (slug: string) => `/stories/${slug}`,
  about: "/about",
  services: "/about#services",
  contact: "/#contact",
  api: {
    health: "/api/health",
  },
} as const;
