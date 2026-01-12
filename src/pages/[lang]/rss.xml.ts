import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPath } from "@/utils/getPath";
import getSortedPosts from "@/utils/getSortedPosts";
import { SITE } from "@/config";
import { i18nConfig, type Lang } from "@/i18n/config";
import { getLocalizedPath } from "@/i18n/utils";

export async function getStaticPaths() {
  return i18nConfig.locales.map(lang => ({
    params: { lang },
    props: { lang },
  }));
}

export async function GET(context: APIContext) {
  const { lang } = context.props as { lang: Lang };
  const posts = await getSortedPosts(lang);

  const siteTitle = SITE.i18n[lang].title;
  const siteDesc = SITE.i18n[lang].desc;

  return rss({
    title: siteTitle,
    description: siteDesc,
    site: SITE.website,
    items: posts.map(({ data, id, filePath }) => ({
      link: getLocalizedPath(getPath(id, filePath), lang),
      title: data.title,
      description: data.description,
      pubDate: new Date(data.modDatetime ?? data.pubDatetime),
    })),
    customData: `<language>${lang}</language>`,
  });
}
