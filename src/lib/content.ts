import { z } from "zod";
import profileJson from "@/data/profile.json";
import projectsJson from "@/data/projects.json";
import experienceJson from "@/data/experience.json";
import educationJson from "@/data/education.json";
import skillsJson from "@/data/skills.json";
import openSourceJson from "@/data/opensource.json";
import caseStudiesJson from "@/data/case-studies.json";
import approachJson from "@/data/approach.json";
import { profileSchema, projectSchema, experienceSchema, educationSchema, skillGroupSchema, openSourceSchema, caseStudySchema, approachItemSchema } from "./schema";

// Content is validated once at build time, so bad JSON fails the build with a clear message.
export const profile = profileSchema.parse(profileJson);
export const projects = z.array(projectSchema).parse(projectsJson);
export const experience = z.array(experienceSchema).parse(experienceJson);
export const education = z.array(educationSchema).parse(educationJson);
export const skills = z.array(skillGroupSchema).parse(skillsJson);
export const openSource = openSourceSchema.parse(openSourceJson);
export const caseStudies = z.array(caseStudySchema).parse(caseStudiesJson);
export const approach = z.array(approachItemSchema).parse(approachJson);
