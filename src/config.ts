export const SITE = {
  website: "https://blog.ly85.dev/", // replace this with your deployed domain
  author: "YANG",
  profile: "",
  desc: "🧑‍💻教育SaaS产品研发负责人 💪专注效率工具｜AI工作流｜数字生活实践 🐶普通打工牛马，一娃，一汪",
  title: "YANG's Blog",
  logo: {
    src: "/assets/logo.png",
    alt: "YANG logo",
    width: 28,
    height: 28,
  },
  ogImage: "",
  lightAndDarkMode: true,
  postPerIndex: 10,
  postPerPage: 10,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  editPost: {
    enabled: false,
    text: "Edit page", // This will be overridden by i18n translations
    url: "https://github.com/satnaing/astro-paper/edit/main/",
  },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "zh", // html lang code. Set this empty and default will be "en" (deprecated - use i18n config instead)
  timezone: "Asia/Shanghai", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones

  // i18n configuration
  i18n: {
    defaultLang: "zh" as const,
    locales: ["zh", "en"] as const,
    zh: {
      title: "YANG 的博客",
      desc: "🧑‍💻教育SaaS产品研发负责人 💪专注效率工具｜AI工作流｜数字生活实践 🐶普通打工牛马，一娃，一汪",
      ogImage: "",
    },
    en: {
      title: "YANG's Blog",
      desc: "🧑‍💻 Head of R&D for an Education SaaS product 💪 Focused on productivity tools, AI workflows, and digital life practices 🐶 An ordinary working professional, one child, one dog",
      ogImage: "",
    },
  },
} as const;
