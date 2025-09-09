import { createFastLocalizeRequestConfig } from "@fastlocalize/nextjs";
import { localeConfig } from "./config";

export default createFastLocalizeRequestConfig(
  localeConfig,
  async (locale: string) => {
    try {
      return (await import(`./locales/${locale}.json`)).default;
    } catch (error) {
      console.warn(`Failed to load locale ${locale}, falling back to empty object`);
      return {};
    }
  }
);