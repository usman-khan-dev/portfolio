import { z } from "zod";

const url = z.string().url();

export const profileSchema = z.object({
  name: z.string().min(1),
  title: z.string(),
  headline: z.string(),
  intro: z.string(),
  location: z.string(),
  education: z.string(),
  founderNote: z.string(),
  email: z.string().email(),
  cvUrl: z.string().nullable(),
  social: z.object({ github: url, linkedin: url.nullable() }),
  seo: z.object({ title: z.string(), description: z.string() }),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  category: z.string(),
  summary: z.string(),
  contribution: z.string(),
  tech: z.array(z.string()),
  featured: z.boolean(),
  placeholder: z.boolean(),
  caseStudy: z.boolean(),
  links: z.object({ live: url.optional(), repo: url.optional() }),
});

export const experienceSchema = z.object({
  role: z.string(),
  organization: z.string(),
  period: z.string(),
  placeholder: z.boolean(),
  points: z.array(z.string()).min(1),
});

export const skillGroupSchema = z.object({ group: z.string(), items: z.array(z.string()).min(1) });

export const openSourceSchema = z.object({
  project: z.string(),
  title: z.string(),
  number: z.number().int(),
  status: z.string(),
  summary: z.string(),
  url: url,
});

export type Profile = z.infer<typeof profileSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type OpenSource = z.infer<typeof openSourceSchema>;
