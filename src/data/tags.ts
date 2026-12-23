import type { CollectionEntry } from "astro:content";
import type { Lang } from "@/i18n/config";
import tagNames from "./tagNames.json";
import { slugifyStr } from "@/utils/slugify";

type BlogEntry = CollectionEntry<"blog-zh" | "blog-en">;

export interface TagMeta {
  key: string;
  label: string;
  description?: string;
  order: number;
}

export function getCanonicalTagMeta(lang: Lang): TagMeta[] {
  return tagNames.map((names, index) => ({
    key: names[lang],
    label: names[lang],
    order: index + 1,
  }));
}

export function hasCanonicalTagMeta(lang: Lang): boolean {
  return getCanonicalTagMeta(lang).length > 0;
}

export function getCanonicalTagBySlug(
  lang: Lang,
  tagSlug: string,
): TagMeta | undefined {
  return getCanonicalTagMeta(lang).find(
    (tag) => slugifyStr(tag.key) === tagSlug,
  );
}

export function getCanonicalTagsWithCount(posts: BlogEntry[], lang: Lang) {
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return getCanonicalTagMeta(lang).map((tag) => ({
    tag: slugifyStr(tag.key),
    tagName: tag.label,
    count: counts.get(tag.key) ?? 0,
  }));
}
