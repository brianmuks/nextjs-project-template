export const appLinks = {
  home: "/",
  properties: "/properties",
  property: (slug: string) => `/properties/${slug}`,
  stories: "/stories",
  story: (slug: string) => `/stories/${slug}`,
  contact: "/#contact",
  api: {
    health: "/api/health",
  },
} as const;
