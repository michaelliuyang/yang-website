import type { Lang } from "@/i18n/config";

interface LogNote {
  text: string;
  href?: string;
}

interface LogEntry {
  date: string;
  notes: Record<Lang, LogNote>;
}

// Dates use YYYY-MM-DD. Add entries here when there is something to share.
export const buildLog: LogEntry[] = [
  {
    date: "2026-12-28",
    notes: {
      zh: {
        text: "把我和咖啡豆画进了首页。加了「再走一圈」，从一个问题出发，串起我写过的文章和听过的播客。",
        href: "/zh/",
      },
      en: {
        text: "Coffee Bean and I are on the new homepage. In “One More Lap,” I follow a question through an essay I wrote and a podcast I listened to.",
        href: "/en/",
      },
    },
  },
  {
    date: "2026-12-27",
    notes: {
      zh: {
        text: "给播客听记补上了本期看点和说话人的名字。之前分享出去的链接也还能用。",
        href: "/zh/listening/archive/",
      },
      en: {
        text: "I added episode highlights and speaker names to my podcast notes. Links I shared earlier still work.",
        href: "/en/listening/archive/",
      },
    },
  },
  {
    date: "2026-12-23",
    notes: {
      zh: {
        text: "「声迹」上线了。从通勤路上听过的播客里，挑了 28 期分享给你。",
        href: "/zh/listening/",
      },
      en: {
        text: "I launched Soundmarks with 28 episodes I listened to on my commute.",
        href: "/en/listening/",
      },
    },
  },
  {
    date: "2026-12-21",
    notes: {
      zh: {
        text: "给家里的小狗咖啡豆画了张像素画，单独留了一页讲它的故事。",
        href: "/zh/coffee-bean/",
      },
      en: {
        text: "Our dog, Coffee Bean, got a pixel portrait and a page of his own.",
        href: "/en/coffee-bean/",
      },
    },
  },
  {
    date: "2026-12-08",
    notes: {
      zh: { text: "把文章、个人产品和在用工具整理到同一个站点。" },
      en: {
        text: "Brought my writing, personal projects, and everyday tools together on one site.",
      },
    },
  },
];
