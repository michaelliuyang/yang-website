import type { CollectionEntry } from "astro:content";
import { sortPosts } from "./getSortedPosts";
import { slugifyAll } from "./slugify";

/**
 * 按标签过滤并排序文章
 * @param posts 文章数组
 * @param tag 标签 slug
 * @returns 过滤并排序后的文章数组
 */
const getPostsByTag = (
  posts: CollectionEntry<"blog-zh" | "blog-en">[],
  tag: string,
) =>
  sortPosts(posts.filter((post) => slugifyAll(post.data.tags).includes(tag)));

export default getPostsByTag;
