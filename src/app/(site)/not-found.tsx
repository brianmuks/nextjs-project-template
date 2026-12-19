"use client";

import { NotFoundContent } from "@components/site/not-found-content";

// notFound() inside the site: the (site) layout already adds the header and footer.
export default function SiteNotFound() {
  return <NotFoundContent />;
}
