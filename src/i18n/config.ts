export const i18nConfig = {
  locales: ["zh", "en"],
} as const;

export type Lang = (typeof i18nConfig.locales)[number];
export const defaultLang = "zh" satisfies Lang;
