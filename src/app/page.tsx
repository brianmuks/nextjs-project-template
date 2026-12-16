import { LandingPage } from "@features/landing/components/landing-page";
import { getFeaturedListings } from "@features/listings/server/get-listings";
import { getStories } from "@features/stories/server/get-stories";

// Server component: fetch on the server, pass plain data to client components.
export default async function HomePage() {
  const [featuredListings, stories] = await Promise.all([
    getFeaturedListings(3),
    getStories(4),
  ]);

  return <LandingPage featuredListings={featuredListings} stories={stories} />;
}
