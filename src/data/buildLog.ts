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
    date: "2026-12-08",
    notes: {
      zh: { text: "把文章、个人产品和在用工具整理到同一个站点。" },
      en: {
        text: "Brought my writing, personal projects, and everyday tools together on one site.",
      },
    },
  },
];
