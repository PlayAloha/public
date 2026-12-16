import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Guides live as Markdown in content/<section>/. A leading number or date only sets the order and leaves the URL.
const slug = ({ entry }) => entry.replace(/\.md$/, '').replace(/^(\d{4}-\d{2}-\d{2}|\d+)-/, '');
const schema = z.object({
  title: z.string(),
  description: z.string().min(60),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  order: z.number().optional(),
  art: z.string().optional(),
  players: z.string().optional(),
  mode: z.string().optional(),
  game: z.string().optional(),
});
const section = (name) => defineCollection({ loader: glob({ pattern: '*.md', base: `./content/${name}`, generateId: slug }), schema });

export const collections = { jogos: section('jogos'), blog: section('blog'), novidades: section('novidades') };
