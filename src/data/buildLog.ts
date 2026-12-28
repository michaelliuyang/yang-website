import type { Lang } from "@/i18n/config";

interface LogEntry {
  date: string;
  notes: Record<Lang, string>;
}

// Dates use YYYY-MM-DD. Add entries here when there is something to share.
export const buildLog: LogEntry[] = [
  {
    date: "2026-12-28",
    notes: {
      zh: "把我和咖啡豆画进了首页。加了「再走一圈」，从一个问题出发，串起我写过的文章和听过的播客。",
      en: "Coffee Bean and I are on the new homepage. In “One More Lap,” I follow a question through an essay I wrote and a podcast I listened to.",
    },
  },
  {
    date: "2026-12-27",
    notes: {
      zh: "给播客听记补上了本期看点和说话人的名字。之前分享出去的链接也还能用。",
      en: "I added episode highlights and speaker names to my podcast notes. Links I shared earlier still work.",
    },
  },
  {
    date: "2026-12-23",
    notes: {
      zh: "「声迹」上线了。从通勤路上听过的播客里，挑了 28 期分享给你。",
      en: "I launched Soundmarks with 28 episodes I listened to on my commute.",
    },
  },
  {
    date: "2026-12-21",
    notes: {
      zh: "给家里的小狗咖啡豆画了张像素画，单独留了一页讲它的故事。",
      en: "Our dog, Coffee Bean, got a pixel portrait and a page of his own.",
    },
  },
  {
    date: "2026-12-08",
    notes: {
      zh: "把文章、个人产品和在用工具整理到同一个站点。",
      en: "Brought my writing, personal projects, and everyday tools together on one site.",
    },
  },
];
