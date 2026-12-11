import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// 每篇文章一个文件夹：src/content/blog/<文章名>/index.md，图片和 index.md 放在一起
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string().default(''),
			date: z.coerce.date(),
			updated: z.coerce.date().optional(),
			cover: image().optional(),
			tags: z.array(z.string()).default([]),
			draft: z.boolean().default(false),
			// 从旧 WordPress 博客迁移过来的文章，记录原地址
			originalUrl: z.string().url().optional(),
			// 旧博客上的评论（只读存档）
			comments: z
				.array(
					z.object({
						author: z.string(),
						date: z.coerce.date(),
						content: z.string(),
						replyTo: z.string().optional(),
					}),
				)
				.default([]),
		}),
});

export const collections = { blog };
