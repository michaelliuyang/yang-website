import { BLOG_PATH } from "@/content.config";
import { i18nConfig } from "@/i18n/config";
import { slugifyStr } from "./slugify";

/**
 * Get full path of a blog post
 * @param id - id of the blog post (aka slug)
 * @param filePath - the blog post full file location
 * @param includeBase - whether to include `/posts` in return value
 * @returns blog post path
 */
export function getPath(
  id: string,
  filePath: string | undefined,
  includeBase = true,
) {
  const pathSegments = filePath
    ?.replace(BLOG_PATH, "")
    .split("/")
    .filter((path) => path !== "") // remove empty string in the segments ["", "other-path"] <- empty string will be removed
    .filter((path) => !path.startsWith("_")) // exclude directories start with underscore "_"
    .slice(0, -1) // remove the last segment_ file name_ since it's unnecessary
    .map((segment) => slugifyStr(segment)); // slugify each segment path

  // Making sure `id` does not contain the directory
  const blogIdSegments = id.split("/");
  const slug = blogIdSegments[blogIdSegments.length - 1] ?? id;

  const localeSet = new Set(i18nConfig.locales);
  const normalizedSegments = pathSegments?.filter((segment, index) => {
    if (
      index === 0 &&
      localeSet.has(segment as (typeof i18nConfig.locales)[number])
    ) {
      return false;
    }

    return true;
  });

  const segments = [
    ...(includeBase ? ["posts"] : []),
    ...(normalizedSegments ?? []),
    slug,
  ].filter(Boolean);

  const joined = segments.join("/");
  return includeBase ? `/${joined}` : joined;
}
