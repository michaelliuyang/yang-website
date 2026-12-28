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

export const recentTools = [codex, obsidian, { ...subcast, name: "Subcast" }];

export const agents = [
  { ...codex, zh: "主力 Agent", en: "Main agent" },
  {
    id: "orca",
    href: "https://github.com/stablyai/orca",
    name: "Orca",
    zh: "跨项目、跨工程 Coding",
    en: "Coding across projects and repos",
  },
];

export const development = [
  {
    id: "opendesign",
    name: "OpenDesign",
    href: "https://open-design.ai/official/",
    zh: "网站和产品设计",
    en: "Web and product design",
  },
  {
    id: "linear",
    name: "Linear",
    href: "https://linear.app/download",
    zh: "跟进需求和任务",
    en: "Track issues and tasks",
  },
  {
    id: "dbx",
    name: "DBX",
    href: "https://dbxio.com/",
    zh: "查询数据",
    en: "Query databases",
  },
  {
    id: "ego-lite",
    name: "ego lite",
    href: "https://github.com/citrolabs/ego-lite",
    zh: "浏览器自动化",
    en: "Browser automation",
  },
];

export const knowledge = [
  { ...obsidian, zh: "整理笔记", en: "Organize notes" },
  { ...subcast, zh: "播客转写", en: "Transcribe podcasts" },
  {
    id: "captae",
    name: "Captae",
    href: "https://github.com/sol1560/Captae",
    zh: "搜字幕找视频片段",
    en: "Find clips by subtitle",
  },
  {
    id: "miaoyan",
    href: "https://github.com/tw93/MiaoYan",
    name: "妙言",
    zh: "起草文章",
    en: "Draft articles",
  },
];

export const terminal = {
  id: "kaku",
  href: "https://github.com/tw93/Kaku",
  name: "Kaku",
};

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
    zh: "Personal Agent",
    en: "Personal Agent",
  },
  {
    id: "raycast",
    href: "https://www.raycast.com/",
    name: "Raycast",
    zh: "键盘启动应用",
    en: "Launch apps by keyboard",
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
    name: "mo",
    zh: "用 Mole 清理系统",
    en: "Clean up my Mac with Mole",
  },
  {
    id: "zlib",
    href: "https://github.com/heartleo/zlib#install",
    name: "zlib",
    zh: "搜索图书",
    en: "Find books",
  },
  {
    id: "lark-cli",
    href: "https://github.com/larksuite/cli#installation--quick-start",
    name: "lark-cli",
    zh: "整理飞书文档",
    en: "Organize Lark docs",
  },
  {
    id: "dws",
    href: "https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli",
    name: "dws",
    zh: "查钉钉文档和日程",
    en: "Find DingTalk docs and events",
  },
  {
    id: "cap-cli",
    href: "https://capwise.qiaomu.ai/",
    name: "cap-cli",
    zh: "用 Capwise 录屏",
    en: "Record and export with Capwise",
  },
  {
    id: "gh",
    href: "https://cli.github.com/",
    name: "gh",
    zh: "查 GitHub PR 状态",
    en: "Check GitHub PRs and CI results",
  },
];
