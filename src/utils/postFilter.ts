import type { CollectionEntry } from "astro:content";
import { SITE } from "@/config";

/**
 * 过滤草稿和未到发布时间的文章
 * @param post 文章条目（支持任何博客集合）
 * @returns 是否应该发布此文章
 */
const postFilter = ({ data }: CollectionEntry<"blog-zh" | "blog-en">) => {
  const isPublishTimePassed =
    Date.now() >
    new Date(data.pubDatetime).getTime() - SITE.scheduledPostMargin;
  return !data.draft && (import.meta.env.DEV || isPublishTimePassed);
};

export default postFilter;
