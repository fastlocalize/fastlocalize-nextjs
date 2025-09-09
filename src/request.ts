import { getRequestConfig } from "next-intl/server";
import type { LocaleConfig } from "./types";

export function createFastLocalizeRequestConfig(
  config: LocaleConfig,
  messageLoader: (locale: string) => Promise<any>
) {
  const { locales, defaultLocale } = config;

  return getRequestConfig(async ({ requestLocale }) => {
    // This typically corresponds to the `[locale]` segment
    let locale = await requestLocale;

    // Ensure that a valid locale is used
    if (!locale || !locales.includes(locale)) {
      locale = defaultLocale;
    }

    return {
      locale,
      messages: await messageLoader(locale),
    };
  });
}