import type { LocaleConfig } from "./types";
import type { FastLocalizeConfig } from "./provider";



export function getFastLocalizeConfig({ projectId, projectToken, livebox }: { projectId?: string, projectToken?: string, livebox?: string} = {}): FastLocalizeConfig {
  console.log("getFastLocalizeConfig", projectId, projectToken, livebox);
  const finalProjectId = projectId || process.env.NEXT_PUBLIC_FASTLOCALIZE_PROJECT_ID;
  const finalProjectToken = projectToken || process.env.NEXT_PUBLIC_FASTLOCALIZE_TOKEN;
  const finalLivebox = livebox || process.env.NEXT_PUBLIC_FASTLOCALIZE_LIVEBOX || "latest";

  if (!finalProjectId) {
    throw new Error(
      "NEXT_PUBLIC_FASTLOCALIZE_PROJECT_ID environment variable is required"
    );
  }

  if (!finalProjectToken) {
    throw new Error(
      "NEXT_PUBLIC_FASTLOCALIZE_TOKEN environment variable is required"
    );
  }

  return {
    projectId: finalProjectId,
    projectToken: finalProjectToken,
    apiUrl: process.env.NEXT_PUBLIC_FASTLOCALIZE_API_URL || "https://api.fastlocalize.com",
    livebox: finalLivebox,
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