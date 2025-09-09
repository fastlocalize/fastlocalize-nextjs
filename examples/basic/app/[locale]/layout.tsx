import {
  FastLocalizeProvider,
  getFastLocalizeConfig,
  validateLocaleConfig,
} from "@fastlocalize/nextjs";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { localeConfig } from "@/i18n/config";

// Validate config on startup
validateLocaleConfig(localeConfig);

export async function generateStaticParams() {
  return localeConfig.locales.map((locale) => ({ locale }));
}

interface LayoutProps {
  children: React.ReactNode;
  params: {
    locale: string;
  };
}

export default async function RootLayout({
  children,
  params: { locale },
}: LayoutProps) {
  // Validate locale parameter
  if (!localeConfig.locales.includes(locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Load messages and config
  const messages = await getMessages();
  const fastLocalizeConfig = getFastLocalizeConfig();

  return (
    <html lang={locale}>
      <head>
        <title>FastLocalize Next.js Example</title>
      </head>
      <body>
        <FastLocalizeProvider
          locale={locale}
          messages={messages}
          config={fastLocalizeConfig}
        >
          {children}
        </FastLocalizeProvider>
      </body>
    </html>
  );
}