import createMiddleware from "next-intl/middleware";
import type { LocaleConfig } from "./types";

export function createFastLocalizeMiddleware(config: LocaleConfig) {
  const {
    locales,
    defaultLocale,
    localePrefix = "as-needed",
    localeDetection = true,
  } = config;

  return createMiddleware({
    locales,
    defaultLocale,
    localePrefix,
    localeDetection,
  });
}

export const defaultConfig = {
  // Match only internationalized pathnames, excluding _next, api, and static assets
  matcher: ["/((?!_next|api|robots.txt|sitemap|favicon.ico|.*\\..*).*)", "/"],
};