"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { useState } from "react";
import { Toaster } from "sonner";

import type { Locale, Messages } from "@/lib/i18n";

import { I18nProvider } from "./i18n-provider";

export function AppProviders({
  children,
  locale,
  messages
}: {
  children: React.ReactNode;
  locale: Locale;
  messages: Messages;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 15_000,
            refetchOnWindowFocus: false
          }
        }
      })
  );

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <I18nProvider locale={locale} messages={messages}>
        <QueryClientProvider client={queryClient}>
          {children}
          <Toaster richColors closeButton position="top-right" theme="dark" />
        </QueryClientProvider>
      </I18nProvider>
    </ThemeProvider>
  );
}
