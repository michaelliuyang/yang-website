import type { CollectionEntry } from "astro:content";
import type { Lang } from "@/i18n/config";
import { slugifyStr } from "@/utils/slugify";

type BlogEntry = CollectionEntry<"blog-zh" | "blog-en">;

export interface TagMeta {
  key: string;
  label: string;
  description?: string;
  order: number;
}

export const tagMetaZh: TagMeta[] = [
  { key: "AI", label: "AI", order: 1 },
  { key: "AI Coding", label: "AI Coding", order: 2 },
  { key: "Agent", label: "Agent", order: 3 },
  { key: "研发管理", label: "研发管理", order: 4 },
  { key: "工程规范", label: "工程规范", order: 5 },
  { key: "研发效能", label: "研发效能", order: 6 },
  { key: "SaaS", label: "SaaS", order: 7 },
  { key: "知识管理", label: "知识管理", order: 8 },
  { key: "个人总结", label: "个人总结", order: 9 },
  { key: "思考", label: "思考", order: 10 },
];

export const tagMetaEn: TagMeta[] = [
  { key: "AI", label: "AI", order: 1 },
  { key: "AI Coding", label: "AI Coding", order: 2 },
  { key: "Agent", label: "Agent", order: 3 },
  {
    key: "Engineering Management",
    label: "Engineering Management",
    order: 4,
  },
  { key: "Engineering Standards", label: "Engineering Standards", order: 5 },
  {
    key: "Engineering Productivity",
    label: "Engineering Productivity",
    order: 6,
  },
  { key: "SaaS", label: "SaaS", order: 7 },
  { key: "Knowledge Management", label: "Knowledge Management", order: 8 },
  { key: "Personal Review", label: "Personal Review", order: 9 },
  { key: "Thinking", label: "Thinking", order: 10 },
];

const canonicalTagMetaByLang: Partial<Record<Lang, TagMeta[]>> = {
  zh: tagMetaZh,
  en: tagMetaEn,
};

export function getCanonicalTagMeta(lang: Lang): TagMeta[] {
  return canonicalTagMetaByLang[lang] ?? [];
}

export function hasCanonicalTagMeta(lang: Lang): boolean {
  return getCanonicalTagMeta(lang).length > 0;
}

export function getCanonicalTagBySlug(
  lang: Lang,
  tagSlug: string
): TagMeta | undefined {
  return getCanonicalTagMeta(lang).find(tag => slugifyStr(tag.key) === tagSlug);
}

export function getCanonicalTagsWithCount(posts: BlogEntry[], lang: Lang) {
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return getCanonicalTagMeta(lang).map(tag => ({
    tag: slugifyStr(tag.key),
    tagName: tag.label,
    count: counts.get(tag.key) ?? 0,
  }));
}
