import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  // Cada aula é uma pasta: src/content/lessons/<slug>/pt.mdx e en.mdx
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lessons' }),
  schema: ({ image }) =>
    z.object({
      youtubeId: z.string().nullable().default(null),
      title: z.string(),
      shortTitle: z.string().optional(),
      track: z.enum(['backend', 'banco', 'arquitetura', 'mensageria', 'cloud']),
      level: z.enum(['iniciante', 'intermediario', 'avancado']),
      duration: z.string().optional(),
      publishedAt: z.coerce.date().nullable().default(null),
      description: z.string(),
      learn: z.array(z.string()).default([]),
      timestamps: z.array(z.object({ time: z.string(), label: z.string() })).default([]),
      tags: z.array(z.string()).default([]),
      repo: z.string().url().nullable().default(null),
      cover: image().optional(),
      featured: z.boolean().default(false),
      status: z.enum(['publicado', 'em-breve']).default('publicado'),
      isPresentation: z.boolean().default(false),
      /** Idioma em que o vídeo foi gravado (não o da página) */
      videoLang: z.enum(['pt', 'en']).default('pt'),
    }),
});

export const collections = { lessons };
