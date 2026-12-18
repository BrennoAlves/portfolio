import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const pesquisasCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pesquisas' }),
  schema: ({ image }) => z.object({
    titulo: z.string(),
    subtitulo: z.string(),
    data: z.string(),
    tags: z.array(z.string()),
    imagemCapa: image(),
    descricao: z.string(),
  }),
});

const projetosCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projetos' }),
  schema: z.object({
    titulo: z.string(),
    subtitulo: z.string(),
    data: z.string(),
    tags: z.array(z.string()),
    descricao: z.string(),
    repo: z.string().optional(),
    site: z.string().optional(),
  }),
});

export const collections = {
  pesquisas: pesquisasCollection,
  projetos: projetosCollection,
};
