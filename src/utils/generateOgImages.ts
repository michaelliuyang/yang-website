import { Resvg } from "@resvg/resvg-js";
import { type CollectionEntry } from "astro:content";
import type { Lang } from "@/i18n/config";
import postOgImage from "./og-templates/post";
import siteOgImage from "./og-templates/site";

function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  return pngData.asPng();
}

/**
 * 为文章生成 OG 图片
 * @param post 文章条目（支持任何博客集合）
 * @returns PNG 图片缓冲区
 */
export async function generateOgImageForPost(
  post: CollectionEntry<"blog-zh" | "blog-en">,
) {
  const svg = await postOgImage(post);
  return svgBufferToPngBuffer(svg);
}

/**
 * 为站点生成 OG 图片
 * @param lang 语言代码（可选，用于多语言站点）
 * @returns PNG 图片缓冲区
 */
export async function generateOgImageForSite(lang?: Lang) {
  const svg = await siteOgImage(lang);
  return svgBufferToPngBuffer(svg);
}
