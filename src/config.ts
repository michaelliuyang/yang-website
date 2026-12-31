export const SITE = {
  website: "https://blog.ly85.dev/",
  author: "YANG",
  profile: "",
  title: "YANG's Blog",
  logo: {
    src: "/assets/logo.png?v=3d",
    avatar: "/assets/yang-avatar.png?v=3d",
  },
  lightAndDarkMode: true,
  postPerPage: 10,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  timezone: "Asia/Shanghai",

  // i18n configuration
  i18n: {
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
