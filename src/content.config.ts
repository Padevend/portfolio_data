import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    locale: z.enum(['en', 'fr']).default('en'),
    translationKey: z.string().optional(),
    description: z.string(),
    longDescription: z.string().optional(),
    category: z.enum([
      'Artificial Intelligence',
      'Machine Learning',
      'Data Science',
      'Data Engineering',
      'Research',
      'Software & Tools',
    ]),
    status: z
      .enum(['exploring', 'in-progress', 'prototype', 'completed', 'archived'])
      .default('exploring'),
    featured: z.boolean().default(false),
    displayOrder: z.number().int().default(10),
    thumbnail: z.string().optional(),
    gallery: z.array(z.string()).default([]),
    technologies: z.array(z.string()).default([]),
    githubUrl: z.url().optional().or(z.literal('')),
    demoUrl: z.url().optional().or(z.literal('')),
    publicationDate: z.coerce.date().optional(),
    problemStatement: z.string().optional(),
    objectives: z.array(z.string()).default([]),
    methodology: z.string().optional(),
    architecture: z.string().optional(),
    experiments: z.string().optional(),
    results: z.string().optional(),
    challenges: z.string().optional(),
    limitations: z.string().optional(),
    futureWork: z.string().optional(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    locale: z.enum(['en', 'fr']).default('en'),
    translationKey: z.string().optional(),
    excerpt: z.string(),
    coverImage: z.string().optional(),
    category: z.enum([
      'AI & Machine Learning',
      'Deep Learning',
      'Data Science',
      'Data Engineering',
      'Research Notes',
      'Engineering Insights',
    ]),
    tags: z.array(z.string()).default([]),
    publicationDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Pavel Mbah Ndam'),
    featured: z.boolean().default(false),
    readingTime: z.number().int().min(1).default(5),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    references: z
      .array(
        z.object({
          title: z.string(),
          url: z.string().optional(),
          note: z.string().optional(),
        })
      )
      .default([]),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/skills' }),
  schema: z.object({
    name: z.string(),
    category: z.enum([
      'Artificial Intelligence',
      'Machine Learning',
      'Data Science',
      'Data Engineering',
      'Programming',
      'Tools & Infrastructure',
    ]),
    descriptionEn: z.string().optional(),
    descriptionFr: z.string().optional(),
    learningStage: z.enum(['foundational', 'applied', 'exploring']).default('applied'),
    featured: z.boolean().default(false),
    displayOrder: z.number().int().default(10),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/testimonials' }),
  schema: z.object({
    person: z.string(),
    position: z.string(),
    organization: z.string(),
    relationship: z.string(),
    quote: z.string(),
    portrait: z.string().optional(),
    permissionConfirmed: z.boolean().default(false),
    featured: z.boolean().default(false),
    locale: z.enum(['en', 'fr']).default('en'),
  }),
});

const experiences = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/experiences' }),
  schema: z.object({
    organization: z.string(),
    positionEn: z.string(),
    positionFr: z.string(),
    location: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    descriptionEn: z.string().optional(),
    descriptionFr: z.string().optional(),
    responsibilitiesEn: z.array(z.string()).default([]),
    responsibilitiesFr: z.array(z.string()).default([]),
    technologies: z.array(z.string()).default([]),
    featured: z.boolean().default(true),
    displayOrder: z.number().int().default(10),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/education' }),
  schema: z.object({
    institution: z.string(),
    degreeEn: z.string(),
    degreeFr: z.string(),
    location: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    descriptionEn: z.string().optional(),
    descriptionFr: z.string().optional(),
    highlightsEn: z.array(z.string()).default([]),
    highlightsFr: z.array(z.string()).default([]),
    featured: z.boolean().default(true),
    displayOrder: z.number().int().default(10),
  }),
});

export const collections = {
  projects,
  posts,
  skills,
  testimonials,
  experiences,
  education,
};
