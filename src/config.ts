export const SITE = {
  website: "https://blog.ly85.dev/", // replace this with your deployed domain
  author: "YANG",
  profile: "https://satnaing.dev/",
  desc: "A minimal, responsive and SEO-friendly Astro blog theme.",
  title: "YANG's Blog",
  ogImage: "astropaper-og.jpg",
  lightAndDarkMode: true,
  postPerIndex: 4,
  postPerPage: 4,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  editPost: {
    enabled: true,
    text: "Edit page", // This will be overridden by i18n translations
    url: "https://github.com/satnaing/astro-paper/edit/main/",
  },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "en", // html lang code. Set this empty and default will be "en" (deprecated - use i18n config instead)
  timezone: "Asia/Bangkok", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones

  // i18n configuration
  i18n: {
    defaultLang: 'zh' as const,
    locales: ['zh', 'en'] as const,
    zh: {
      title: "YANG 的博客",
      desc: "一个简洁、响应式、SEO 友好的 Astro 博客主题。",
      ogImage: "astropaper-og.jpg",
    },
    en: {
      title: "YANG's Blog",
      desc: "A minimal, responsive and SEO-friendly Astro blog theme.",
      ogImage: "astropaper-og.jpg",
    },
  },
} as const;
