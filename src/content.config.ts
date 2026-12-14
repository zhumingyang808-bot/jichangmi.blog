import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['选购指南', '消费决策', '网络知识', '技术原理', '客户端指南', 'AI与流媒体', '故障排查', '风险避坑', '场景指南']),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    status: z.enum(['ready', 'pending', 'draft']).default('ready'),
    quickAnswer: z.string(),
    readingMinutes: z.number().default(6),
  }),
});

const brandReviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/brand-reviews' }),
  schema: z.object({
    brandId: z.string(),
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    status: z.enum(['ready', 'pending', 'draft']).default('ready'),
  }),
});

export const collections = { guides, brandReviews };
