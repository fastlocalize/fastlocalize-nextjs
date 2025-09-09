import { useTranslations, useLocale, useMessages } from "next-intl";

// Re-export next-intl hooks for convenience
export { useTranslations, useLocale, useMessages };

// Add any FastLocalize-specific hooks here if needed in the future
export function useFastLocalizeLocale() {
  return useLocale();
}

export function useFastLocalizeTranslations(namespace?: string) {
  return useTranslations(namespace);
}