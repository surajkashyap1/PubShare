import { z } from "zod";

import { listingStatusSchema } from "./enums";

export const listingFiltersSchema = z.object({
  specialty: z.string().optional(),
  type: z.string().optional(),
  authorRole: z.string().optional(),
  locationMode: z.enum(["remote", "on-site", "hybrid"]).optional(),
  posterType: z.enum(["student", "doctor", "society"]).optional(),
  q: z.string().optional()
});

export const listingSchema = z.object({
  id: z.string().uuid(),
  posterId: z.string().uuid(),
  title: z.string().min(3).max(120),
  summary: z.string().min(20).max(300),
  description: z.string().min(30).max(4000),
  specialty: z.string().min(2).max(120),
  projectType: z.string().min(2).max(120),
  authorRole: z.string().min(2).max(120),
  locationMode: z.enum(["remote", "on-site", "hybrid"]),
  posterType: z.enum(["student", "doctor", "society"]),
  status: listingStatusSchema,
  closesAt: z.string().datetime().optional().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export const createListingSchema = listingSchema.omit({
  id: true,
  posterId: true,
  status: true,
  createdAt: true,
  updatedAt: true
});

export const updateListingSchema = createListingSchema.partial();

export type Listing = z.infer<typeof listingSchema>;
export type ListingFilters = z.infer<typeof listingFiltersSchema>;
export type CreateListingInput = z.infer<typeof createListingSchema>;
export type UpdateListingInput = z.infer<typeof updateListingSchema>;

