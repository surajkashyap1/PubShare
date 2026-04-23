import { z } from "zod";

import { verificationStatusSchema } from "./enums";

export const adminReviewSchema = z.object({
  id: z.string().uuid(),
  subjectType: z.enum(["user", "listing"]),
  subjectId: z.string().uuid(),
  reviewerId: z.string().uuid(),
  notes: z.string().min(3).max(1200),
  outcome: verificationStatusSchema,
  createdAt: z.string().datetime()
});

export const createAdminReviewSchema = adminReviewSchema.omit({
  id: true,
  reviewerId: true,
  createdAt: true
});

export type AdminReview = z.infer<typeof adminReviewSchema>;
export type CreateAdminReviewInput = z.infer<typeof createAdminReviewSchema>;

