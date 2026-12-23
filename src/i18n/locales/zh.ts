/**
 * 中文翻译字典
 */

export default {
  // 导航
  nav: {
    main_navigation: "主导航",
    projects: "项目",
    uses: "在用",
    skip_to_content: "跳到内容",
    open_menu: "打开菜单",
    close_menu: "关闭菜单",
    posts: "文章",
    tags: "标签",
    about: "关于",
    archives: "归档",
    search: "搜索",
    toggle_theme: "切换明暗主题",
  },

  // 语言切换
  language: {
    select: "选择语言",
    current: "当前语言：{language}",
  },

  // 首页
  home: {
    greeting: "YANG",
    rss_feed: "RSS 订阅",
    description:
      "🧑‍💻教育SaaS产品研发负责人 💪专注效率工具｜AI工作流｜数字生活实践 🐶普通打工牛马，一娃，一汪",
    read_blog: "YANG",
    readme: "README",
    for_more_info: "了解更多信息。",
    social_links: "社交链接",
    featured: "置顶文章",
    recent_posts: "最近文章",
    all_posts: "所有文章",
  },

  // 分页
  pagination: {
    prev: "上一页",
    next: "下一页",
  },

  // 文章详情
  post: {
    updated: "更新",
    previous: "上一篇文章",
    next: "下一篇文章",
    copy: "复制",
    copied: "已复制",
    edit: "编辑页面",
    back_to_top: "回到顶部",
    share: "分享这篇文章",
    go_back: "返回",
  },

  // 面包屑
  breadcrumb: {
    home: "首页",
    posts: "文章",
    posts_page: "文章（第 {page} 页）",
    page: "第 {page} 页",
  },

  // 页面标题和描述
  pages: {
    posts: {
      title: "文章",
      desc: "我发布的所有文章。",
      description: "我发布的所有文章。",
    },
    tags: {
      title: "标签",
      desc: "文章中使用的所有标签。",
      description: "文章中使用的所有标签。",
    },
    tag: {
      title: "标签",
      description: '所有带有 "{tag}" 标签的文章。',
    },
    archives: {
      title: "归档",
      desc: "我归档的所有文章。",
      description: "我归档的所有文章。",
    },
    search: {
      title: "搜索",
      desc: "搜索任何文章",
      description: "搜索任何文章...",
      placeholder: "搜索文章...",
      dev_warning: "开发模式警告！搜索功能仅在生产构建后可用。运行",
      dev_command: "pnpm run build",
      error: "搜索加载失败，请刷新页面重试。",
    },
    404: {
      title: "页面未找到",
      desc: "抱歉，找不到该页面。",
      back_home: "返回首页",
    },
  },

  // 月份名称（按索引访问，0-11）
  months: [
    "一月",
    "二月",
    "三月",
    "四月",
    "五月",
    "六月",
    "七月",
    "八月",
    "九月",
    "十月",
    "十一月",
    "十二月",
  ],

  // 页脚
  footer: {
    copyright: "版权所有 ©",
    all_rights_reserved: "保留所有权利。",
  },

  // RSS
  rss: {
    title: "RSS 订阅",
    desc: "订阅以获取最新文章",
  },

  // 通用
  common: {
    by: "作者",
    in: "在",
    on: "于",
    minute: "分钟",
    minutes: "分钟",
    read: "阅读",
  },
} as const;
