import type { CollectionEntry } from "astro:content";

type GroupKey = string | number | symbol;

type BlogEntry = CollectionEntry<"blog-zh" | "blog-en">;

interface GroupFunction<T> {
  (item: T, index?: number): GroupKey;
}

const getPostsByGroupCondition = (
  posts: BlogEntry[],
  groupFunction: GroupFunction<BlogEntry>,
) => {
  const result: Record<GroupKey, BlogEntry[]> = {};
  for (let i = 0; i < posts.length; i++) {
    const item = posts[i];
    const groupKey = groupFunction(item, i);
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
  }
  return result;
};

export default getPostsByGroupCondition;
