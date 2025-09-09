import type { FastLocalizeConfig, LocaleConfig } from "./types";

export function getFastLocalizeConfig(): FastLocalizeConfig {
  const projectId = process.env.NEXT_PUBLIC_FASTLOCALIZE_PROJECT_ID;
  const secret = process.env.NEXT_PUBLIC_FASTLOCALIZE_SECRET;

  if (!projectId) {
    throw new Error(
      "NEXT_PUBLIC_FASTLOCALIZE_PROJECT_ID environment variable is required"
    );
  }

  if (!secret) {
    throw new Error(
      "NEXT_PUBLIC_FASTLOCALIZE_SECRET environment variable is required"
    );
  }

  return {
    projectId,
    secret,
    apiUrl: process.env.NEXT_PUBLIC_FASTLOCALIZE_API_URL || "https://api.fastlocalize.com",
    livebox: process.env.NEXT_PUBLIC_FASTLOCALIZE_LIVEBOX || "latest",
    enableMissingKeySubmission: process.env.NEXT_PUBLIC_FASTLOCALIZE_ENABLE_MISSING_KEY_SUBMISSION !== "false",
  };
}

export function validateLocaleConfig(config: LocaleConfig): void {
  if (!config.locales || !Array.isArray(config.locales) || config.locales.length === 0) {
    throw new Error("LocaleConfig must have a non-empty locales array");
  }

  if (!config.defaultLocale) {
    throw new Error("LocaleConfig must have a defaultLocale");
  }

  if (!config.locales.includes(config.defaultLocale)) {
    throw new Error("defaultLocale must be included in the locales array");
  }
}