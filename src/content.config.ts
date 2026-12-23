import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { SITE } from "@/config";
import type { Lang } from "@/i18n/config";

export const BLOG_PATH = "src/data/blog";

/**
 * 创建博客集合的通用 schema
 */
const createBlogSchema = (lang: Lang) =>
  defineCollection({
    loader: glob({ pattern: "**/[^_]*.md", base: `./${BLOG_PATH}/${lang}` }),
    schema: ({ image }) =>
      z.object({
        author: z.string().default(SITE.author),
        pubDatetime: z.date(),
        modDatetime: z.date().optional().nullable(),
        title: z.string(),
        featured: z.boolean().optional(),
        draft: z.boolean().optional(),
        tags: z.array(z.string()).default(["others"]),
        ogImage: image().or(z.string()).optional(),
        description: z.string(),
        canonicalURL: z.string().optional(),
        hideEditPost: z.boolean().optional(),
        timezone: z.string().optional(),
        lang: z.literal(lang).default(lang),
      }),
  });

// 为每种语言定义独立的集合
const blogZh = createBlogSchema("zh");
const blogEn = createBlogSchema("en");

export const collections = {
  "blog-zh": blogZh,
  "blog-en": blogEn,
  // 保留旧的 blog 集合名称以保持向后兼容（可选）
  blog: blogZh, // 默认指向中文集合
};

/**
 * 根据语言代码获取对应的博客集合名称
 * @param lang 语言代码
 * @returns 集合名称
 */
export function getBlogCollection(lang: Lang): "blog-zh" | "blog-en" {
  return `blog-${lang}` as "blog-zh" | "blog-en";
}
