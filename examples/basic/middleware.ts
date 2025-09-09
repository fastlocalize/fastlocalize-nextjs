import { createFastLocalizeMiddleware, defaultMiddlewareConfig } from "@fastlocalize/nextjs";
import { localeConfig } from "./i18n/config";

export default createFastLocalizeMiddleware(localeConfig);

export const config = defaultMiddlewareConfig;