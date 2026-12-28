# YANG 个人网站维护指南

这是部署在 Vercel 上的 Astro 静态网站。使用 pnpm 和仓库里的锁文件。初次安装、启动和预览见 [README.md](README.md)。

## 先定位修改入口

- `src/pages/index.astro` 和 `src/pages/[lang]/index.astro` 共用 `src/components/PersonalHome.astro`。保持 `/` 直接展示中文首页，保留 `/zh/` 和 `/en/`。
- 路由放在 `src/pages/`，布局在 `src/layouts/`，通用样式在 `src/styles/`。组件文件用 PascalCase，函数和变量用 camelCase，Markdown 文件用 kebab-case。`@/` 指向 `src/`。
- 站点信息在 `src/config.ts`，社交入口在 `src/constants.ts`，各栏目的内容入口见 README。调整通用导航或样式时，同时检查首页、列表页和文章详情页。
- `src/i18n/config.ts` 声明支持的语言。界面文案在 `src/i18n/locales/`，部分栏目有独立的双语数据。改文案时在原数据源同步更新两种语言，保留播客听记的原文。

## 维护内容和链接

- 文章集合由 `src/content.config.ts` 定义。中英文译文在 `src/data/blog/{zh,en}/` 下使用相同的相对文件名。语言切换按文件路径找译文，网址由文章 ID 和 `src/utils/getPath.ts` 生成。已有文件名和历史 slug 可能不同，修改前先核对两种语言的链接。
- 文章需有标题、描述、发布时间和非空的标签列表。日期带时区，标签按 `src/data/tagNames.json` 取值。文件名以 `_` 开头时加载器会跳过文件。`draft: true` 在开发和生产环境都隐藏。生产构建按 `src/utils/postFilter.ts` 过滤未来文章，当前允许提前 15 分钟展示。
- 「再走一圈」由 `src/data/walks.ts` 关联文章文件名、单集 slug 和时间点。任一引用失效都会隐藏对应手记。改动后检查首页、手记详情和回链。
- 声迹只读取 `src/data/listening/` 的公开快照。按 [同步说明](docs/listening.md) 更新，不引入原始转写、个人索引或本地知识库路径。撤回内容时检查生成页面、封面和搜索结果。
- 关于页的构建日志在 `src/data/buildLog.ts`，按日期倒序维护中英文纯文本，保留默认折叠。
- `vercel.json` 维护旧 RSS 地址，`astro.config.ts` 根据公开单集生成旧链接跳转。改路由时都要核对。

## 验证与交付

1. 运行 `pnpm run lint` 和 `pnpm run format:check`。需要修正格式时用 Prettier 只处理改动文件。
2. 运行 `pnpm run content:check` 和 `pnpm run i18n:check`。两项检查独立于构建。
3. 运行 `pnpm run build`，确认类型、静态生成、站内链接和中英文搜索索引都通过。仓库没有单独的单元测试命令。涉及交互或布局时用 `pnpm preview` 检查桌面和手机、明暗主题及双语切换。
4. 提交前检查差异。不要提交环境密钥、私人笔记、`dist/`、`.astro/`、`public/pagefind/` 或本地方案和截图。提交信息遵循 Conventional Commits。PR 说明改动、验证结果和影响范围，视觉调整附截图。
