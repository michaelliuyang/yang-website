/**
 * UI 翻译字典统一导出
 */

import zh from "./locales/zh";
import en from "./locales/en";

export const ui = {
  zh,
  en,
} as const;

// 导出翻译字典的类型，用于类型检查
export type TranslationKeys = keyof typeof zh;
