import "server-only";
import { z } from "zod";
import { listingSchema, type Listing } from "../types";
import { sampleListings } from "./sample-listings";

/**
 * Where listings come from. The UI only talks to this interface, so moving
 * from sample data to the real source (the Fairworld API, WordPress or the
 * new backend) means adding one adapter here and nothing else.
 */
export interface ListingsSource {
  list(): Promise<Listing[]>;
}

export const sampleListingsSource: ListingsSource = {
  async list() {
    // Validate so sample data can't drift from the schema unnoticed.
    return z.array(listingSchema).parse(sampleListings);
  },
};

export function getListingsSource(): ListingsSource {
  return sampleListingsSource;
}
