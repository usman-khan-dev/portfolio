import { z } from "zod";

const url = z.string().url();
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const profileSchema = z.object({
  name: z.string().min(1),
  title: z.string(),
  headline: z.string(),
  intro: z.string(),
  location: z.string(),
  education: z.string(),
  founderNote: z.string(),
  availability: z.string().min(1),
  email: z.string().email(),
  cvUrl: z.string().nullable(),
  updatedAt: isoDate,
  social: z.object({ github: url, linkedin: url.nullable(), x: url.optional() }),
  seo: z.object({ title: z.string(), description: z.string() }),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  category: z.string(),
  status: z.string().min(1),
  summary: z.string(),
  contribution: z.string(),
  tech: z.array(z.string()),
  featured: z.boolean(),
  placeholder: z.boolean(),
  caseStudy: z.boolean(),
  image: z.object({
    src: z.string(),
    alt: z.string(),
  }).optional(),
  links: z.object({ live: url.optional(), repo: url.optional() }),
});

export const experienceSchema = z.object({
  role: z.string(),
  organization: z.string(),
  period: z.string(),
  placeholder: z.boolean(),
  points: z.array(z.string()).min(1),
});

export const educationSchema = z.object({
  qualification: z.string().min(1),
  institution: z.string().min(1),
  period: z.string().min(1),
  detail: z.string().min(1),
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

export const caseStudySchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  category: z.string().min(1),
  status: z.string().min(1),
  period: z.string().min(1),
  role: z.string().min(1),
  summary: z.string().min(1),
  problem: z.array(z.string()).min(1),
  solution: z.string().min(1),
  architecture: z.array(z.string()).min(1),
  highlights: z.array(z.object({ title: z.string(), description: z.string() })).min(1),
  tradeoffs: z.array(z.object({ decision: z.string().min(1), rationale: z.string().min(1) })).min(1),
  screenshots: z.array(z.object({
    src: z.string().optional(),
    label: z.string().optional(),
    alt: z.string(),
    caption: z.string(),
  })).min(1),
  tech: z.array(z.string()).min(1),
  operatingSystem: z.string().min(1),
  links: z.object({ live: url.optional(), repo: url.optional() }),
  publishedAt: isoDate,
  updatedAt: isoDate,
  seo: z.object({ title: z.string(), description: z.string() }),
});

export const approachItemSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  evidence: z.string().min(1),
});

export type Profile = z.infer<typeof profileSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type OpenSource = z.infer<typeof openSourceSchema>;
export type CaseStudy = z.infer<typeof caseStudySchema>;
export type ApproachItem = z.infer<typeof approachItemSchema>;
