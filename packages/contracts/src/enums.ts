import { z } from "zod";

export const userRoleSchema = z.enum(["student", "poster", "admin"]);
export const listingStatusSchema = z.enum(["draft", "open", "closed", "matched"]);
export const applicationStatusSchema = z.enum([
  "submitted",
  "shortlisted",
  "accepted",
  "rejected",
  "withdrawn_disabled"
]);
export const verificationStatusSchema = z.enum([
  "unverified",
  "pending",
  "verified",
  "rejected"
]);

export type UserRole = z.infer<typeof userRoleSchema>;
export type ListingStatus = z.infer<typeof listingStatusSchema>;
export type ApplicationStatus = z.infer<typeof applicationStatusSchema>;
export type VerificationStatus = z.infer<typeof verificationStatusSchema>;

