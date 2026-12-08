import type { APIRoute } from "astro";
import { SITE } from "@/config";

export const GET: APIRoute = () => {
  const url = (path: string) => new URL(path, SITE.website).href;
  const body = [
    "# YANG",
    "",
    "> Notes on AI coding, engineering teams, and digital life.",
    "",
    "## Chinese",
    "",
    `- [文章](${url("/zh/posts/")})`,
    `- [项目](${url("/zh/projects/")})`,
    `- [在用](${url("/zh/uses/")})`,
    "",
    "## English",
    "",
    `- [Writing](${url("/en/posts/")})`,
    `- [Projects](${url("/en/projects/")})`,
    `- [Uses](${url("/en/uses/")})`,
  ].join("\n");
  return new Response(body + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
