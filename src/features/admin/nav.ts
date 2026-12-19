export const adminLinks = {
  dashboard: "/admin",
  properties: "/admin/properties",
  newProperty: "/admin/properties/new",
  property: (id: string) => `/admin/properties/${id}`,
  posts: "/admin/posts",
  newPost: "/admin/posts/new",
  post: (slug: string) => `/admin/posts/${slug}`,
  inquiries: "/admin/inquiries",
} as const;
