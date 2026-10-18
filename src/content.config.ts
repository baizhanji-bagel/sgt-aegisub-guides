import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const docs = defineCollection({
  // 所有教程正文都在 src/docs 下，支持子目录（子目录会变成 URL 层级）。
  loader: glob({ pattern: '**/*.md', base: './src/docs' }),
  schema: z.object({
    /** 页面标题，同时会出现在侧边栏和 <title> 里 */
    title: z.string(),
    /** 一句话摘要，用于页面导语、搜索结果和侧边栏悬停 */
    description: z.string().optional(),
    /** 侧边栏分组名，见 src/site.ts 中的 GROUP_ORDER */
    group: z.string().default('其他'),
    /** 组内排序，数字小的在前 */
    order: z.number().default(99),
    /** 草稿：不会进入导航，也不会生成路由 */
    draft: z.boolean().default(false),
    /** 是否显示右侧「本页目录」 */
    toc: z.boolean().default(true),
  }),
});

export const collections = { docs };
