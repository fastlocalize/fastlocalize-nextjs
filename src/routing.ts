import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";
import type { LocaleConfig } from "./types";

export function createFastLocalizeRouting(config: LocaleConfig) {
  const {
    locales,
    defaultLocale,
    localePrefix = "as-needed",
    localeDetection = true,
  } = config;

  const routing = defineRouting({
    locales,
    defaultLocale,
    localePrefix,
    localeDetection,
  });

  // Create navigation helpers
  const navigation = createNavigation(routing);

  return {
    routing,
    locales,
    defaultLocale,
    localeNames: config.localeNames || {},
    ...navigation,
  };
}