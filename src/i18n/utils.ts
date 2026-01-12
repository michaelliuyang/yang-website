/**
 * i18n 工具函数
 * 提供翻译、语言检测、URL 生成等功能
 */

import { ui } from './ui';
import { defaultLang, type Lang } from './config';

/**
 * 翻译函数
 * @param lang 语言代码
 * @param key 翻译键（支持嵌套，如 'nav.posts'）
 * @param params 可选的参数对象，用于替换模板中的占位符
 * @returns 翻译后的文本
 */
export function t(lang: Lang, key: string, params?: Record<string, string | number>): string {
  const keys = key.split('.');
  let value: unknown = ui[lang];

  for (const k of keys) {
    if (value && typeof value === 'object' && !Array.isArray(value) && k in value) {
      value = (value as Record<string, unknown>)[k];
    } else {
      return key;
    }
  }

  if (typeof value !== 'string') {
    return key;
  }

  let result = value;

  // 如果提供了参数，替换模板中的占位符
  if (params) {
    Object.entries(params).forEach(([paramKey, paramValue]) => {
      result = result.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(paramValue));
    });
  }

  return result;
}

/**
 * 从 URL 路径中提取语言代码
 * @param pathname URL 路径名
 * @returns 语言代码，如果无法提取则返回默认语言
 */
export function getLangFromUrl(pathname: string): Lang {
  const segments = pathname.split('/').filter(Boolean);
  const potentialLang = segments[0];

  if (potentialLang === 'zh' || potentialLang === 'en') {
    return potentialLang as Lang;
  }

  return defaultLang;
}

/**
 * 生成本地化的 URL 路径
 * @param path 原始路径（不含语言前缀）
 * @param lang 目标语言
 * @returns 完整的本地化路径
 */
export function getLocalizedPath(path: string, lang: Lang): string {
  // 移除开头的斜杠（如果有）
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  // 确保路径不以斜杠结尾（除非是根路径）
  const normalizedPath = cleanPath.endsWith('/') && cleanPath !== '/'
    ? cleanPath.slice(0, -1)
    : cleanPath;

  return `/${lang}/${normalizedPath}`;
}

/**
 * 从当前路径切换到另一种语言
 * @param currentPath 当前完整路径
 * @param targetLang 目标语言
 * @returns 新的本地化路径
 */
export function switchLanguagePath(currentPath: string, targetLang: Lang): string {
  const currentLang = getLangFromUrl(currentPath);
  const pathWithoutLang = currentPath.replace(`/${currentLang}`, '');
  return getLocalizedPath(pathWithoutLang, targetLang);
}

/**
 * 检测浏览器首选语言
 * @param acceptLanguage Accept-Language header 的值
 * @returns 检测到的语言代码
 */
export function detectBrowserLanguage(acceptLanguage: string | null): Lang {
  if (!acceptLanguage) {
    return defaultLang;
  }

  // 解析 Accept-Language header
  if (acceptLanguage.includes('zh')) {
    return 'zh';
  } else if (acceptLanguage.includes('en')) {
    return 'en';
  }

  return defaultLang;
}

/**
 * 格式化带参数的翻译文本
 * @param text 包含占位符的文本，如 "Posts (page {page})"
 * @param params 参数对象，如 { page: 2 }
 * @returns 格式化后的文本
 */
export function formatTranslation(text: string, params: Record<string, string | number>): string {
  let result = text;

  for (const [key, value] of Object.entries(params)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), String(value));
  }

  return result;
}
