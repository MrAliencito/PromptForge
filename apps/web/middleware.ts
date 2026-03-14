import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { LOCALE_COOKIE_NAME, defaultLocale, localeFromPathname, resolveLocale, stripLocalePrefix } from "@/lib/i18n";

const PUBLIC_FILE = /\.[^/]+$/;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/robots") ||
    pathname.startsWith("/sitemap") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const pathLocale = localeFromPathname(pathname);
  const cookieLocale = resolveLocale(request.cookies.get(LOCALE_COOKIE_NAME)?.value);
  const locale = pathLocale ?? cookieLocale ?? defaultLocale;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-promptforge-locale", locale);

  if (pathLocale) {
    const rewrittenUrl = request.nextUrl.clone();
    rewrittenUrl.pathname = stripLocalePrefix(pathname);

    const response = NextResponse.rewrite(rewrittenUrl, {
      request: {
        headers: requestHeaders
      }
    });

    response.cookies.set(LOCALE_COOKIE_NAME, locale, {
      httpOnly: false,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 365
    });

    return response;
  }

  const response = NextResponse.next({
    request: {
      headers: requestHeaders
    }
  });

  response.cookies.set(LOCALE_COOKIE_NAME, locale, {
    httpOnly: false,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365
  });

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"]
};
