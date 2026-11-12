import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PREFECTURE_SLUGS } from './data/prefectures';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Drafts are excluded from lists, RSS, and the build.
			draft: z.boolean().default(false),
		}),
});

// One file per visited prefecture. The filename doesn't matter; `prefecture` does.
const japan = defineCollection({
	loader: glob({ base: './src/content/japan', pattern: '*.md' }),
	schema: ({ image }) =>
		z.object({
			prefecture: z.enum(PREFECTURE_SLUGS),
			// Months visited, as YYYY-MM. Drives the trip timeline.
			visits: z.array(z.string().regex(/^\d{4}-\d{2}$/)).min(1),
			// One line shown in the side panel and the trip list.
			summary: z.string(),
			photos: z
				.array(
					z.object({
						src: image(),
						alt: z.string(),
						caption: z.string().optional(),
					}),
				)
				.default([]),
		}),
});

export const collections = { blog, japan };
