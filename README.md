# YANG 的个人网站

[中文首页](https://blog.ly85.dev/) · [English](https://blog.ly85.dev/en/) · [中文 RSS](https://blog.ly85.dev/zh/rss.xml) · [English RSS](https://blog.ly85.dev/en/rss.xml)

我在这里写研发管理、AI 工作流和数字生活，也记录自己在做的产品、常用的工具，以及和咖啡豆散步时想到的问题。

[声迹](https://blog.ly85.dev/zh/listening/)收录我选出来的播客听记。首页的「再走一圈」从一个问题出发，把一篇文章和一期播客里的具体时刻串在一起。每篇手记都能回到原文和对应的听记。

## 本地运行

推荐 Node.js 22 和 pnpm 10。仓库包含构建所需的公开数据和字体，无需连接个人知识库。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开 [localhost:4321](http://localhost:4321/)。根路径和 `/zh/` 都展示中文首页，英文入口是 `/en/`。

全文搜索使用 Pagefind。首次运行或修改内容后，执行以下命令生成双语索引并预览生产版本。

```sh
pnpm run build
pnpm preview
```

## 修改内容

| 要改什么                   | 从哪里开始                                                                                         |
| -------------------------- | -------------------------------------------------------------------------------------------------- |
| 首页介绍、项目进展         | [personal.ts](src/data/personal.ts)                                                                |
| 首页精选文章和「再走一圈」 | [walks.ts](src/data/walks.ts)                                                                      |
| 中英文文章及标签           | [中文文章](src/data/blog/zh/)、[英文文章](src/data/blog/en/)、[标签对照表](src/data/tagNames.json) |
| 播客听记、节目和封面       | [公开快照](src/data/listening/)和[同步说明](docs/listening.md)                                     |
| 「在用」工具清单           | [tools.ts](src/data/tools.ts)                                                                      |
| 关于、社交链接和构建日志   | [关于页](src/data/about/)、[联系方式](src/constants.ts)、[构建日志](src/data/buildLog.ts)          |
| 咖啡豆的故事和相册         | [文字](src/data/coffee-bean/)、[照片](src/assets/coffee-bean/)                                     |

### 写一篇文章

在 `src/data/blog/zh/` 下新建 Markdown 文件，例如 `review-notes.md`。文件开头写入以下信息。

```yaml
---
title: 一次代码评审，我会先看什么
description: 从需求边界到测试用例，记录一次代码评审的顺序。
pubDatetime: 2026-01-01T09:00:00+08:00
tags:
  - 工程规范
draft: true
---
```

用二级标题划分正文，两个及以上二级标题会生成文章目录。准备发布时将 `draft` 改为 `false`，核对发布时间。开发模式也会过滤草稿。草稿标记仅控制网页展示，提交到 Git 的原文仍可被仓库读者看到。

英文译文放在 `src/data/blog/en/` 的相同相对路径下，标签使用对照表中的英文名称。切换语言时按文件路径匹配译文，已发布文章要保留原有的 `slug`。

## 检查和部署

```sh
pnpm run lint
pnpm run format:check
pnpm run content:check
pnpm run i18n:check
pnpm run build
```

内容检查覆盖文章标签、关于页结构和联系方式。国际化检查核对中英文界面文案的键。构建依次执行 Astro 类型检查、静态生成、站内链接检查和 Pagefind 索引生成。部署目录是 `dist/`，索引也会复制到 `public/pagefind/` 供开发环境使用。

网站通过 Vercel 部署，`main` 对应生产环境。[vercel.json](vercel.json) 将旧订阅地址 `/feed` 和 `/feed/` 转到中文 RSS。站点域名和时区在 [src/config.ts](src/config.ts) 中设置。可选的 `PUBLIC_GOOGLE_SITE_VERIFICATION` 会写入页面，生产构建还会加载 [Google Analytics](src/components/GoogleAnalytics.astro)。复用项目时请替换这些站点信息。

## 致谢

网站基于 [AstroPaper](https://github.com/satnaing/astro-paper) 改造，使用 Astro 5、TypeScript 和 Tailwind CSS 4。原主题的版权声明见 [MIT 许可证](LICENSE)，本地字体的授权见 [OFL](src/assets/fonts/OFL.txt)。
