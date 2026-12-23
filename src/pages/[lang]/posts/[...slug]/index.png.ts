import type { APIRoute } from "astro";
import { type CollectionEntry } from "astro:content";
import { getPath } from "@/utils/getPath";
import { generateOgImageForPost } from "@/utils/generateOgImages";
import { SITE } from "@/config";
import getSortedPosts from "@/utils/getSortedPosts";
import { i18nConfig, type Lang } from "@/i18n/config";

export async function getStaticPaths() {
  if (!SITE.dynamicOgImage) {
    return [];
  }

  const paths = [];

  for (const lang of i18nConfig.locales) {
    const posts = await getSortedPosts(lang as Lang);
    const postsWithoutOgImage = posts.filter(({ data }) => !data.ogImage);

    const langPaths = postsWithoutOgImage.map((post) => ({
      params: {
        lang,
        slug: getPath(post.id, post.filePath, false),
      },
      props: { post, lang },
    }));

    paths.push(...langPaths);
  }

  return paths;
}

export const GET: APIRoute = async ({ props }) => {
  if (!SITE.dynamicOgImage) {
    return new Response(null, {
      status: 404,
      statusText: "Not found",
    });
  }

  const { post } = props as {
    post: CollectionEntry<"blog-zh" | "blog-en">;
    lang: Lang;
  };
  const buffer = await generateOgImageForPost(post);
  return new Response(new Uint8Array(buffer), {
    headers: { "Content-Type": "image/png" },
  });
};
