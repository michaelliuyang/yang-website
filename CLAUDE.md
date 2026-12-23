# CLAUDE.md

本文件为 Claude Code (claude.ai/code) 在处理此仓库代码时提供指导。

## 仓库概览

这是一个 AstroPaper 博客 - 一个简洁、响应式、可访问且 SEO 友好的 Astro 博客主题。它使用 Astro 5.x 和 TailwindCSS 4.x、TypeScript，并包含模糊搜索（Pagefind）、动态 OG 图片生成、RSS 订阅和站点地图生成等功能。

## 开发命令

所有命令使用 `pnpm`（推荐）或 `npm`：

```bash
# 开发
pnpm install              # 安装依赖
pnpm run dev              # 启动开发服务器，访问 localhost:4321
pnpm run sync             # 为 Astro 模块生成 TypeScript 类型

# 构建和预览
pnpm run build            # 类型检查、构建站点、生成搜索索引、复制 pagefind 到 public/
pnpm run preview          # 本地预览生产构建

# 代码质量
pnpm run format:check     # 使用 Prettier 检查代码格式
pnpm run format           # 使用 Prettier 格式化代码
pnpm run lint             # 使用 ESLint 进行代码检查

# Docker（替代方案）
docker build -t astropaper .
docker run -p 4321:80 astropaper
```

## 架构

### 内容管理

- **博客文章**：以 Markdown 文件形式存储在 `src/data/blog/` 目录
- **内容模式**：在 `src/content.config.ts` 中使用 Zod 验证定义
- **文章头信息**：包括 `title`、`description`、`pubDatetime`、`tags`、`draft`、`featured`、`ogImage` 等
- **草稿文章**：以 `_` 前缀的文件或设置 `draft: true` 的文章会在构建时被排除
- **时区支持**：支持每篇文章的时区覆盖，全局默认设置在 `src/config.ts`

### 路由和页面

- **动态路由**：`src/pages/posts/[...slug]/index.astro` 生成单篇文章页面
- **分页**：`src/pages/posts/[...page].astro` 处理分页的文章列表
- **静态页面**：`about.md`、`search.astro`、`archives/index.astro`
- **API 路由**：`og.png.ts`、`rss.xml.ts`、`robots.txt.ts` 用于元数据/订阅生成

### 搜索功能

构建过程生成静态搜索索引：

1. `astro build` 创建 `dist/` 目录
2. `pagefind --site dist` 在 `dist/pagefind/` 生成搜索索引
3. 索引被复制到 `public/pagefind/` 供客户端通过 `@pagefind/default-ui` 进行搜索

### OG 图片生成

动态 OG 图片在构建时生成：

- 由 `src/config.ts` 中的 `dynamicOgImage: true` 控制
- 生成逻辑在 `src/utils/generateOgImages.ts`
- 模板在 `src/utils/og-templates/`
- 使用 Satori + Resvg 进行 SVG → PNG 转换
- 全站 OG 图片通过 API 路由在 `/og.png` 提供服务

### 配置

**站点配置**（`src/config.ts`）：

- `SITE.website`：部署域名（当前为 `https://blog.ly85.dev/`）
- `SITE.author`：默认作者名称
- `SITE.postPerPage`：分页时每页文章数
- `SITE.lightAndDarkMode`：主题切换
- `SITE.showArchives`：显示/隐藏归档页面
- `SITE.editPost.url`：GitHub 编辑链接基础 URL
- `SITE.timezone`：全局时区（IANA 格式）

**路径别名**：`@/*` 映射到 `src/*`（在 `tsconfig.json` 中配置）

**环境变量**：

- `PUBLIC_GOOGLE_SITE_VERIFICATION`：可选的 Google 站点验证标签

### Markdown 处理

在 `astro.config.ts` 中配置：

- **Remark 插件**：`remark-toc`（目录）、`remark-collapse`（可折叠部分）
- **Shiki 语法高亮**：浅色主题 `min-light`，深色主题 `night-owl`
- **自定义转换器**：`transformerFileName.js` 用于代码块文件名显示，以及来自 `@shikijs/transformers` 的高亮/差异转换器

### 样式

- **框架**：通过 `@tailwindcss/vite` 使用 TailwindCSS 4.x
- **排版**：`@tailwindcss/typography` 插件用于文章样式
- **全局样式**：`src/styles/`
- **主题切换**：`public/toggle-theme.js` 用于客户端主题切换

## 关键工具函数

- `getSortedPosts()`：过滤草稿，按发布日期排序
- `getPath()`：从文章文件路径生成 URL slug
- `getUniqueTags()`：从文章中提取唯一标签
- `getPostsByTag()`：按标签过滤文章
- `generateOgImages()`：为文章创建动态 OG 图片

## 重要说明

- **构建顺序很重要**：构建脚本必须先运行 `astro build`，然后再运行 `pagefind` 以生成搜索索引
- **内容集合**：文章使用 Astro 的内容集合 API 和 `glob` 加载器模式
- **文件命名**：以 `_` 开头的文章被视为草稿/笔记并被排除
- **图片优化**：启用了 Astro 的内置图片优化和响应式样式
- **Vite 配置**：由于原生依赖，将 `@resvg/resvg-js` 排除在优化之外
