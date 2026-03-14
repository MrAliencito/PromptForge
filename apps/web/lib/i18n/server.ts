import { cookies, headers } from "next/headers";

import { createTranslator, LOCALE_COOKIE_NAME, defaultLocale, getRequestLocaleFromRequest, resolveLocale } from "@/lib/i18n";
import { enMessages } from "@/lib/i18n/messages/en";
import { esMessages } from "@/lib/i18n/messages/es";

const LOCALE_HEADER_NAME = "x-promptforge-locale";

const messagesByLocale = {
  es: esMessages,
  en: enMessages
} as const;

export async function getRequestLocale() {
  const headerBag = await headers();
  const cookieStore = await cookies();

  return resolveLocale(headerBag.get(LOCALE_HEADER_NAME) ?? cookieStore.get(LOCALE_COOKIE_NAME)?.value ?? defaultLocale);
}

export async function getServerI18n() {
  const locale = await getRequestLocale();
  const messages = messagesByLocale[locale];

  return {
    locale,
    messages,
    t: createTranslator(messages)
  };
}

export { getRequestLocaleFromRequest };
