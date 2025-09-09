import { createFastLocalizeRouting } from "@fastlocalize/nextjs";
import { localeConfig } from "./config";

export const {
  routing,
  locales,
  defaultLocale,
  localeNames,
  Link,
  redirect,
  usePathname,
  useRouter,
  getPathname,
} = createFastLocalizeRouting(localeConfig);