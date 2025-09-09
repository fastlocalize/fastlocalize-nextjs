import { NextConfig } from "next";

const createNextIntlPlugin = require("next-intl/plugin");

export function withFastLocalize(
  requestConfigPath: string = "./i18n/request"
): (config: NextConfig) => NextConfig {
  const withNextIntl = createNextIntlPlugin(requestConfigPath);
  
  return (nextConfig: NextConfig = {}) => {
    return withNextIntl(nextConfig);
  };
}