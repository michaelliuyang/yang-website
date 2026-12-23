import type { APIRoute } from "astro";
import { generateOgImageForSite } from "@/utils/generateOgImages";
import { i18nConfig, type Lang } from "@/i18n/config";

export async function getStaticPaths() {
  return i18nConfig.locales.map((lang) => ({
    params: { lang },
    props: { lang },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { lang } = props as { lang: Lang };
  const buffer = await generateOgImageForSite(lang);
  return new Response(new Uint8Array(buffer), {
    headers: { "Content-Type": "image/png" },
  });
};
