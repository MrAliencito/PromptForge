"use client";

import React, { createContext, useContext } from "react";

import { createTranslator, type Locale, type Messages } from "@/lib/i18n";

const I18nContext = createContext<{
  locale: Locale;
  messages: Messages;
  t: ReturnType<typeof createTranslator>;
} | null>(null);

export function I18nProvider({
  children,
  locale,
  messages
}: {
  children: React.ReactNode;
  locale: Locale;
  messages: Messages;
}) {
  return <I18nContext.Provider value={{ locale, messages, t: createTranslator(messages) }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error("useI18n must be used inside I18nProvider.");
  }

  return context;
}
