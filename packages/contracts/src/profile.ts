import { z } from "zod";

import { verificationStatusSchema } from "./enums";

export const profileSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  headline: z.string().max(140),
  bio: z.string().max(1200),
  university: z.string().max(120).optional().nullable(),
  linkedInUrl: z.string().url().optional().nullable(),
  specialties: z.array(z.string()).default([]),
  researchInterests: z.array(z.string()).default([]),
  verificationStatus: verificationStatusSchema
});

export const upsertProfileSchema = profileSchema.omit({
  id: true,
  userId: true,
  verificationStatus: true
});

export type Profile = z.infer<typeof profileSchema>;
export type UpsertProfileInput = z.infer<typeof upsertProfileSchema>;

