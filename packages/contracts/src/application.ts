import { z } from "zod";

import { applicationStatusSchema } from "./enums";

export const applicationSchema = z.object({
  id: z.string().uuid(),
  listingId: z.string().uuid(),
  applicantId: z.string().uuid(),
  statement: z.string().min(20).max(2000),
  status: applicationStatusSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
});

export const createApplicationSchema = applicationSchema.omit({
  id: true,
  applicantId: true,
  status: true,
  createdAt: true,
  updatedAt: true
});

export const updateApplicationStatusSchema = z.object({
  status: applicationStatusSchema
});

export type Application = z.infer<typeof applicationSchema>;
export type CreateApplicationInput = z.infer<typeof createApplicationSchema>;
export type UpdateApplicationStatusInput = z.infer<typeof updateApplicationStatusSchema>;

