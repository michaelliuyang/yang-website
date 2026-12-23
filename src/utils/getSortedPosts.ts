import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";
import type { Lang } from "@/i18n/config";
import { getBlogCollection } from "@/content.config";
import postFilter from "./postFilter";

/**
 * 获取指定语言的已排序文章列表
 * @param lang 语言代码
 * @returns 已排序的文章数组
 */
const getSortedPosts = async (lang: Lang) => {
  const collectionName = getBlogCollection(lang);
  const posts = await getCollection(collectionName, postFilter);

  return posts.sort(
    (a, b) =>
      Math.floor(
        new Date(b.data.modDatetime ?? b.data.pubDatetime).getTime() / 1000,
      ) -
      Math.floor(
        new Date(a.data.modDatetime ?? a.data.pubDatetime).getTime() / 1000,
      ),
  );
};

/**
 * 对已有的文章数组进行排序（用于向后兼容）
 * @param posts 文章数组
 * @returns 已排序的文章数组
 */
export const sortPosts = (posts: CollectionEntry<"blog-zh" | "blog-en">[]) => {
  return posts
    .filter(postFilter)
    .sort(
      (a, b) =>
        Math.floor(
          new Date(b.data.modDatetime ?? b.data.pubDatetime).getTime() / 1000,
        ) -
        Math.floor(
          new Date(a.data.modDatetime ?? a.data.pubDatetime).getTime() / 1000,
        ),
    );
};

export default getSortedPosts;
