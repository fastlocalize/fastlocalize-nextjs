"use client";

import React from "react";
import { NextIntlClientProvider } from "next-intl";

export interface FastLocalizeConfig {
  projectId: string;
  projectToken: string;
  apiUrl?: string;
  livebox?: string;
  enableMissingKeySubmission?: boolean;
}

export interface FastLocalizeProviderProps {
  children: React.ReactNode;
  locale: string;
  messages: any;
  config: FastLocalizeConfig;
  development_env?: string;
}

export default function FastLocalizeProvider({
  children,
  locale,
  messages,
  config,
  development_env = "development",
}: FastLocalizeProviderProps) {
  const {
    projectId,
    projectToken,
    apiUrl = "https://api.fastlocalize.com",
    livebox = "latest",
    enableMissingKeySubmission = true,
  } = config;

  const isDev = process.env.NODE_ENV === development_env;

  const submitMissingKey = async (key: string) => {
    if (!isDev || !enableMissingKeySubmission) {
      return;
    }

    try {
      console.log(`publishing missing key ${key}`)
      const res = await fetch(
        `${apiUrl}/api/projects/${projectId}/liveboxes/${livebox}/translations`,
        {
          method: "POST",
          body: JSON.stringify({
            items: [{ key }],
          }),
          headers: {
            Authorization: `Bearer ${projectToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (process.env.NODE_ENV === development_env) {
        console.log("FastLocalize: Submitted missing key", key, res.status);
      }
    } catch (error) {
      if (process.env.NODE_ENV === development_env) {
        console.error("FastLocalize: Failed to submit missing key", key, error);
      }
    }
  };

  return (
    <NextIntlClientProvider
      messages={messages}
      locale={locale}
      getMessageFallback={({ error, namespace, key }) => {
        if (error.code === "MISSING_MESSAGE") {
          const fullKey = namespace ? `${namespace}.${key}` : key;
          submitMissingKey(fullKey);
        }
        return namespace ? `${namespace}.${key}` : key;
      }}
    >
      {children}
    </NextIntlClientProvider>
  );
}