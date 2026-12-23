/**
 * Astro 中间件
 * 处理语言检测和旧 URL 重定向
 */

import type { APIContext, MiddlewareNext } from "astro";

export const onRequest = async (context: APIContext, next: MiddlewareNext) => {
  const url = new URL(context.request.url);
  const path = url.pathname;

  // 兼容旧的 RSS 订阅地址
  if (path === "/feed" || path === "/feed/") {
    return Response.redirect(new URL("/zh/rss.xml", url.origin), 301);
  }

  // 如果访问旧 URL (不以 /zh/ 或 /en/ 开头)
  if (!path.startsWith("/zh/") && !path.startsWith("/en/")) {
    // 排除静态资源、特殊路由和根路径
    if (
      !path.match(
        /\.(css|js|png|jpg|jpeg|gif|svg|ico|webp|woff|woff2|ttf|eot|xml|txt|pdf)$/,
      ) &&
      path !== "/" &&
      path !== "/404" &&
      path !== "/404/" &&
      !path.startsWith("/_")
    ) {
      // 301 永久重定向到中文版本
      return Response.redirect(new URL(`/zh${path}`, url.origin), 301);
    }
  }

  return next();
};
