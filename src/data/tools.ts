const codex = {
  id: "codex",
  href: "https://openai.com/codex/",
  name: "Codex",
  zh: "写代码、跑测试，也帮我维护 Obsidian 里的知识库。",
  en: "I write and test code with Codex and use it to maintain my Obsidian vault.",
};
const subcast = {
  id: "subcast",
  href: "https://github.com/joeseesun/subcast",
  name: "SubCast",
  zh: "把播客转成带时间戳的文字稿。",
  en: "Turn podcasts into timestamped transcripts.",
};
const obsidian = {
  id: "obsidian",
  href: "https://obsidian.md/download",
  name: "Obsidian",
  zh: "把听记、文章和我在追的问题连起来。",
  en: "Connect listening notes and articles to questions I keep coming back to.",
};

export const recentTools = [codex, obsidian, subcast];

export const agents = [
  codex,
  {
    id: "orca",
    href: "https://github.com/stablyai/orca",
    name: "Orca",
    zh: "把需要在几个应用间来回切换的日常任务交给它。",
    en: "I hand off everyday tasks that would otherwise have me switching between apps.",
  },
];
export const connected = [
  subcast,
  obsidian,
  {
    id: "linear",
    href: "https://linear.app/download",
    name: "Linear",
    zh: "跟进任务，更新进度。",
    en: "Track tasks and update their status.",
  },
  {
    id: "dbx",
    href: "https://dbxio.com/",
    name: "DBX",
    zh: "查数据，核对结果。",
    en: "Query data and check the results.",
  },
  {
    id: "ego-lite",
    href: "https://github.com/citrolabs/ego-lite",
    name: "ego lite",
    zh: "让 Agent 在浏览器里操作网页。",
    en: "Let an agent work in the browser.",
  },
  {
    id: "cuadriver",
    href: "https://github.com/trycua/cua#cua-driver",
    name: "CuaDriver",
    zh: "让 Agent 操作 Mac 桌面应用。",
    en: "Let an agent control Mac apps.",
  },
];
export const everyday = [
  {
    id: "magpie",
    href: "https://github.com/yetone/magpie",
    name: "Magpie",
    zh: "接入模型、管理额度",
    en: "Connect models and track quotas",
  },
  {
    id: "muse",
    href: "https://ai.meta.com/muse/download",
    name: "Muse",
    zh: "日常 AI 助手",
    en: "Everyday AI assistant",
  },
  {
    id: "cursor",
    href: "https://cursor.com/download",
    name: "Cursor",
    zh: "读代码、改代码",
    en: "Read and edit code",
  },
  {
    id: "kaku",
    href: "https://github.com/tw93/Kaku",
    name: "Kaku",
    zh: "在终端跑命令",
    en: "Run shell commands",
  },
  {
    id: "raycast",
    href: "https://www.raycast.com/",
    name: "Raycast",
    zh: "键盘启动应用",
    en: "Launch apps by keyboard",
  },
  {
    id: "miaoyan",
    href: "https://github.com/tw93/MiaoYan",
    name: "妙言",
    zh: "起草文章",
    en: "Draft articles",
  },
  {
    id: "cleanshot",
    href: "https://cleanshot.com/",
    name: "CleanShot X",
    zh: "截图与标注",
    en: "Capture and annotate",
  },
  {
    id: "1password",
    href: "https://1password.com/downloads/mac",
    name: "1Password",
    zh: "管理密码",
    en: "Manage passwords",
  },
];
export const cli = [
  {
    id: "mole",
    href: "https://github.com/tw93/Mole#quick-start",
    name: "Mole",
    zh: "清理系统",
    en: "Clean up my Mac",
  },
  {
    id: "zlib",
    href: "https://github.com/heartleo/zlib#install",
    name: "Zlib",
    zh: "搜索图书",
    en: "Find books",
  },
  {
    id: "lark-cli",
    href: "https://github.com/larksuite/cli#installation--quick-start",
    name: "Lark CLI",
    zh: "在终端处理飞书协作",
    en: "Work in Lark from the terminal",
  },
];
