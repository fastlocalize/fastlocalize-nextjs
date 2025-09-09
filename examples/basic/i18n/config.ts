import { LocaleConfig } from "@fastlocalize/nextjs";

export const localeConfig: LocaleConfig = {
  locales: ["en", "zh-CN", "ja"],
  defaultLocale: "en",
  localeNames: {
    en: "English",
    "zh-CN": "简体中文",
    ja: "日本語",
  },
  localePrefix: "as-needed",
  localeDetection: true,
};