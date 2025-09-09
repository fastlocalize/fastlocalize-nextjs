// Main exports
export { default as FastLocalizeProvider } from "./provider";
export { createFastLocalizeRouting } from "./routing";
export { createFastLocalizeMiddleware, defaultConfig as defaultMiddlewareConfig } from "./middleware";
export { createFastLocalizeRequestConfig } from "./request";
export { getFastLocalizeConfig, validateLocaleConfig } from "./config";
export { withFastLocalize } from "./next-config";

// Hooks
export * from "./hooks";

// Types
export type {
  FastLocalizeConfig,
  LocaleConfig,
  FastLocalizeProviderProps,
} from "./types";

// Utilities
export { useTranslations as useT } from "next-intl";