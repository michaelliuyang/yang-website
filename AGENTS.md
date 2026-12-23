# Repository Guidelines（仓库指南）

## 项目结构与模块组织

- `src/` Astro 源码（pages、layouts、components、styles、utils）。
- `src/pages/` 路由文件，如 `index.astro`、`robots.txt.ts`。
- `src/components/` PascalCase 命名的 `.astro` 组件。
- `src/data/` 内容集合；博客位于 `src/data/blog/{en,zh}/`，关于页在 `src/data/about/`。
- `src/content.config.ts` 前置元数据 schema；`src/config.ts` 站点配置；`src/i18n/` 语言辅助。
- `public/` 静态资源；`dist/` 构建输出。

## 构建、测试与开发命令

使用 `pnpm`（推荐）。

- `pnpm install` 安装依赖。
- `pnpm dev` 启动本地开发服务：`http://localhost:4321`。
- `pnpm run sync` 生成 Astro TypeScript 类型。
- `pnpm run build` 类型检查 + 构建，并生成 Pagefind 索引后复制到 `public/pagefind/`。
- `pnpm preview` 预览生产构建。
- `pnpm run lint` 与 `pnpm run format:check` 作为质量门禁；`pnpm run format` 自动格式化。

## 代码风格与命名约定

使用 Prettier 格式化、ESLint 校验（见 `eslint.config.js`）；提交前建议执行 `pnpm run format`。

- 组件：`src/components/` 下使用 PascalCase（如 `Header.astro`）。
- 内容：Markdown 使用 kebab-case（如 `getting-started.md`）。
- TypeScript/JS：camelCase 标识符，保持模块小而清晰。

## 测试指南

仓库当前没有独立测试框架。使用 `pnpm run build` 做类型检查，`pnpm run lint` 捕获问题。若后续引入测试，请在此补充运行器与命名规则。

## 提交与 PR 规范

使用 Conventional Commits（`cz.yaml`），示例：`feat: add tag filter`、`fix: correct og image path`。
PR 需提供清晰摘要，列出内容/配置变更，视觉调整请附截图，并确保 `pnpm run lint` 与 `pnpm run format:check` 通过。

## 内容编写说明

博客文章位于 `src/data/blog/{en,zh}/`，使用 `title`、`description`、`pubDatetime`、`tags`、`draft` 等前置元数据。文件名以 `_` 开头或 `draft: true` 的文章会在构建中被排除。
