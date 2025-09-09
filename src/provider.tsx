"use client";

import React from "react";
import { NextIntlClientProvider } from "next-intl";
import type { FastLocalizeProviderProps } from "./types";

export default function FastLocalizeProvider({
  children,
  locale,
  messages,
  config,
}: FastLocalizeProviderProps) {
  const {
    projectId,
    secret,
    apiUrl = "https://api.fastlocalize.com",
    livebox = "latest",
    enableMissingKeySubmission = true,
  } = config;

  const isDev = process.env.NODE_ENV === "development";

  const submitMissingKey = async (key: string) => {
    if (!isDev || !enableMissingKeySubmission) {
      return;
    }

    try {
      const res = await fetch(
        `${apiUrl}/api/projects/${projectId}/liveboxes/${livebox}/translations`,
        {
          method: "POST",
          body: JSON.stringify({
            items: [{ key }],
          }),
          headers: {
            Authorization: `Bearer ${secret}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (process.env.NODE_ENV === "development") {
        console.log("FastLocalize: Submitted missing key", key, res.status);
      }
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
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