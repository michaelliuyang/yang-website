import { SITE } from "@/config";
import tagNames from "@/data/tagNames.json";
import { getPath } from "@/utils/getPath";
import getSortedPosts from "@/utils/getSortedPosts";
import { slugifyStr } from "@/utils/slugify";
import type { Lang } from "./config";
import { getLangFromUrl } from "./utils";

type LanguagePaths = Partial<Record<Lang, string>>;

// Keep the URL of each published translation, including historical slugs.
export async function getLanguagePaths(
  pathname: string,
): Promise<LanguagePaths> {
  if (/^\/404(?:\.html|\/)?$/.test(pathname)) return {};

  const lang = getLangFromUrl(pathname);
  const other = lang === "zh" ? "en" : "zh";
  const path = decodeURI(pathname)
    .replace(/^\/(zh|en)(?=\/|$)/, "")
    .replace(/\/$/, "");
  const paths: LanguagePaths = { [lang]: `/${lang}${path}/` };
  let translated = path;

  const tag = path.match(/^\/tags\/([^/]+)(?:\/(\d+))?$/);
  if (tag) {
    const names = tagNames.find((pair) => slugifyStr(pair[lang]) === tag[1]);
    if (!names) return paths;
    const posts = await getSortedPosts(other);
    const count = posts.filter((post) =>
      post.data.tags.includes(names[other]),
    ).length;
    const page = Number(tag[2] ?? 1);
    if (count <= (page - 1) * SITE.postPerPage) return paths;
    translated = `/tags/${slugifyStr(names[other])}${tag[2] ? "/" + tag[2] : ""}`;
  } else if (path.startsWith("/posts/")) {
    const posts = await getSortedPosts(other);
    if (/^\/posts\/\d+$/.test(path)) {
      if (
        Number(path.split("/")[2]) > Math.ceil(posts.length / SITE.postPerPage)
      )
        return paths;
    } else {
      // Translations share the path relative to src/data/blog/{lang}/.
      const current = (await getSortedPosts(lang)).find(
        (post) => getPath(post.id, post.filePath) === path,
      );
      if (!current?.filePath) return paths;
      const file = current.filePath.replace(
        `/blog/${lang}/`,
        `/blog/${other}/`,
      );
      const match = posts.find((post) => post.filePath === file);
      if (!match) return paths;
      translated = getPath(match.id, match.filePath);
    }
  }

  paths[other] = `/${other}${translated}/`;
  return paths;
}
