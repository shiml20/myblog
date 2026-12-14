import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { kinds } from './lib/kinds';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			kind: z.enum(kinds).default('essay'),
			description: z.string(),
			takeaway: z.string().optional(),
			updates: z.array(z.object({
				date: z.coerce.date(),
				note: z.string().min(1),
			})).default([]),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			tags: z.array(z.string()).default([]),
			series: z.string().optional(),
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog };
