import { z } from "zod";

export const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  subdomain: z.string(),
  icon: z.string(),
  status: z.enum(['live', 'beta', 'coming-soon']),
  category: z.string().optional(),
});

export type Project = z.infer<typeof projectSchema>;
