

export interface LocaleConfig {
  locales: string[];
  defaultLocale: string;
  localeNames?: Record<string, string>;
  localePrefix?: 'as-needed' | 'always' | 'never';
  localeDetection?: boolean;
}
