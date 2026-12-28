import { readFileSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";
import type { CollectionEntry } from "astro:content";
import satori from "satori";
import sharp from "sharp";
import { SITE } from "@/config";
import type { Lang } from "@/i18n/config";

// Build-only assets. Fontsource Noto Sans SC 5.3.2 (SIL OFL, see assets/fonts).
const fonts = ["latin", "chinese-simplified"].map((subset) => ({
  name: subset,
  data: readFileSync(`src/assets/fonts/noto-sans-sc-${subset}-700-normal.woff`),
  weight: 700 as const,
}));
const logo = readFileSync("src/assets/images/yang-logo.png").toString("base64");
const walk = sharp("src/assets/images/walk.webp").resize(570).png().toBuffer();

function image(data: string, width: number, height: number) {
  return {
    type: "img",
    props: { width, height, src: "data:image/png;base64," + data },
  };
}

async function cover(title: string, label: string) {
  const units = title.replace(/[^\x00-\x7F]/g, "xx").length;
  const fontSize = units <= 25 ? 72 : units <= 45 ? 54 : units <= 72 ? 50 : 42;
  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          background: "#fff",
          padding: "44px 54px",
          fontWeight: 700,
          color: "#181b22",
        },
        children: [
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: 28,
              },
              children: [image(logo, 106, 106), new URL(SITE.website).hostname],
            },
          },
          {
            type: "div",
            props: {
              style: { display: "flex", alignItems: "center", flexGrow: 1 },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      width: 570,
                      paddingRight: 18,
                    },
                    children: [
                      {
                        type: "div",
                        props: {
                          style: {
                            fontSize: 25,
                            color: "#173fc7",
                            marginBottom: 24,
                            borderLeft: "7px solid #ef511e",
                            paddingLeft: 14,
                          },
                          children: label,
                        },
                      },
                      {
                        type: "div",
                        props: {
                          style: {
                            fontSize,
                            lineHeight: 1.28,
                            letterSpacing: "-0.03em",
                            whiteSpace: "pre-wrap",
                            textWrap: title.includes("\n") ? "wrap" : "balance",
                            lineClamp: 5,
                          },
                          children: title,
                        },
                      },
                    ],
                  },
                },
                image((await walk).toString("base64"), 522, 348),
              ],
            },
          },
        ],
      },
    },
    { width: 1200, height: 630, fonts },
  );
  return new Resvg(svg).render().asPng();
}

export function generateOgImageForPost(
  post: CollectionEntry<"blog-zh" | "blog-en">,
) {
  const date = new Intl.DateTimeFormat("sv-SE", {
    timeZone: SITE.timezone,
  }).format(post.data.pubDatetime);
  return cover(post.data.title, `${post.data.author}   /   ${date}`);
}

export function generateOgImageForSite(lang: Lang = "zh") {
  return lang === "zh"
    ? cover("写研发笔记，听播客，\n陪咖啡豆再走一圈。", SITE.i18n.zh.title)
    : cover(
        "Engineering notes, podcasts and one more lap with Coffee Bean.",
        SITE.i18n.en.title,
      );
}
