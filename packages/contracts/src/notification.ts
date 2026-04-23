import { z } from "zod";

export const notificationSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  title: z.string().min(1).max(140),
  body: z.string().min(1).max(600),
  readAt: z.string().datetime().optional().nullable(),
  createdAt: z.string().datetime()
});

export type Notification = z.infer<typeof notificationSchema>;

