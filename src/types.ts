export interface FastLocalizeConfig {
  projectId: string;
  secret: string;
  apiUrl?: string;
  livebox?: string;
  enableMissingKeySubmission?: boolean;
}

export interface LocaleConfig {
  locales: string[];
  defaultLocale: string;
  localeNames?: Record<string, string>;
  localePrefix?: 'as-needed' | 'always' | 'never';
  localeDetection?: boolean;
}

export interface FastLocalizeProviderProps {
  children: React.ReactNode;
  locale: string;
  messages: any;
  config: FastLocalizeConfig;
}