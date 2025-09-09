import { NextConfig } from "next";

export function withFastLocalize(
  requestConfigPath: string = "./i18n/request"
): (config: NextConfig) => NextConfig {
  return (nextConfig: NextConfig = {}) => {
    // 动态导入 next-intl/plugin 以避免在客户端引用 fs 模块
    const createNextIntlPlugin = require("next-intl/plugin");
    const withNextIntl = createNextIntlPlugin(requestConfigPath);
    
    return withNextIntl(nextConfig);
  };
}