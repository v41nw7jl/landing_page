import { z } from "zod";
import { LucideIcon } from "lucide-react";

export const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  subdomain: z.string(),
  iconComponent: z.any(), // LucideIcon component
  status: z.enum(['live', 'beta', 'coming-soon']),
  category: z.string().optional(),
});

export type Project = z.infer<typeof projectSchema>;
