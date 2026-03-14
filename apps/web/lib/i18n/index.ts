import { enMessages } from "./messages/en";
import { esMessages } from "./messages/es";
import type { MessageSchema } from "./schema";

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";
export const LOCALE_COOKIE_NAME = "promptforge.locale";
export const LOCALE_HEADER_NAME = "x-promptforge-locale";

export type Messages = MessageSchema;

const messagesByLocale: Record<Locale, Messages> = {
  es: esMessages,
  en: enMessages
};

export function resolveLocale(input?: string | null): Locale {
  return locales.includes((input ?? defaultLocale) as Locale) ? ((input ?? defaultLocale) as Locale) : defaultLocale;
}

export function localeFromPathname(pathname: string) {
  for (const locale of locales) {
    if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) {
      return locale;
    }
  }

  return null;
}

export function stripLocalePrefix(pathname: string) {
  const matchedLocale = localeFromPathname(pathname);

  if (!matchedLocale) {
    return pathname;
  }

  if (pathname === `/${matchedLocale}`) {
    return "/";
  }

  return pathname.slice(matchedLocale.length + 1);
}

export function localizePath(pathname: string, locale: Locale) {
  const normalizedPath = stripLocalePrefix(pathname);

  if (locale === defaultLocale) {
    return normalizedPath;
  }

  return normalizedPath === "/" ? `/${locale}` : `/${locale}${normalizedPath}`;
}

export function switchLocaleInPath(pathname: string, locale: Locale) {
  return localizePath(pathname, locale);
}

function getLocaleFromCookieHeader(cookieHeader: string | null) {
  if (!cookieHeader) {
    return null;
  }

  const token = cookieHeader
    .split(";")
    .map((entry) => entry.trim())
    .find((entry) => entry.startsWith(`${LOCALE_COOKIE_NAME}=`));

  return token ? decodeURIComponent(token.split("=").slice(1).join("=")) : null;
}

function interpolate(template: string, values?: Record<string, string | number>) {
  if (!values) {
    return template;
  }

  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template
  );
}

function getValueByPath(messages: Messages, path: string) {
  return path.split(".").reduce<unknown>((result, key) => {
    if (result && typeof result === "object" && key in result) {
      return (result as Record<string, unknown>)[key];
    }

    return undefined;
  }, messages);
}

export function createTranslator(messages: Messages) {
  return (path: string, values?: Record<string, string | number>) => {
    const value = getValueByPath(messages, path);

    if (typeof value !== "string") {
      return path;
    }

    return interpolate(value, values);
  };
}

export function getRequestLocaleFromRequest(request: Request) {
  return resolveLocale(
    request.headers.get(LOCALE_HEADER_NAME) ??
      getLocaleFromCookieHeader(request.headers.get("cookie")) ??
      request.headers.get("accept-language")?.split(",")[0]?.split("-")[0]
  );
}

export function getRequestI18nFromRequest(request: Request) {
  const locale = getRequestLocaleFromRequest(request);
  const messages = messagesByLocale[locale];

  return {
    locale,
    messages,
    t: createTranslator(messages)
  };
}
