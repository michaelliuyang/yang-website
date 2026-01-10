/**
 * i18n 配置文件
 * 定义支持的语言、默认语言和语言相关配置
 */

export const languages = {
  zh: {
    code: 'zh',
    name: '中文',
    dir: 'ltr',
  },
  en: {
    code: 'en',
    name: 'English',
    dir: 'ltr',
  },
} as const;

export const defaultLang = 'zh' as const;

export type Lang = keyof typeof languages;

/**
 * i18n 路由配置
 */
export const i18nConfig = {
  strategy: 'prefix' as const, // 所有语言都使用路径前缀
  defaultLang: 'zh' as const,
  locales: ['zh', 'en'] as const,
  routing: {
    fallback: '/zh/', // 根路径重定向目标
  },
};

/**
 * 检查给定的字符串是否是有效的语言代码
 */
export function isValidLang(lang: string): lang is Lang {
  return lang in languages;
}

/**
 * 获取语言的完整信息
 */
export function getLanguageInfo(lang: Lang) {
  return languages[lang];
}
