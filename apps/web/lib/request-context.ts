import { headers } from "next/headers";

import { env } from "@/lib/env";

const IP_HEADER_CANDIDATES = ["x-forwarded-for", "x-real-ip", "cf-connecting-ip", "fly-client-ip"];

type HeaderBag = {
  get(name: string): string | null;
};

function normalizeOrigin(value: string) {
  try {
    return new URL(value).origin;
  } catch {
    return value.replace(/\/$/, "");
  }
}

function getClientIp(headerBag: HeaderBag) {
  for (const headerName of IP_HEADER_CANDIDATES) {
    const value = headerBag.get(headerName)?.split(",")[0]?.trim();

    if (value) {
      return value;
    }
  }

  return "unknown";
}

export async function buildCurrentRequestRateLimitKey(scope: string, ...parts: Array<string | undefined>) {
  const headerBag = await headers();
  return [scope, getClientIp(headerBag), ...parts].filter(Boolean).join(":");
}

export function buildRequestRateLimitKey(request: Request, scope: string, ...parts: Array<string | undefined>) {
  return [scope, getClientIp(request.headers), ...parts].filter(Boolean).join(":");
}

export function assertTrustedOrigin(request: Request) {
  if (["GET", "HEAD", "OPTIONS"].includes(request.method)) {
    return;
  }

  const origin = request.headers.get("origin");

  if (!origin) {
    throw new Error("Missing origin header.");
  }

  const allowedOrigins = new Set([normalizeOrigin(env.APP_URL), normalizeOrigin(new URL(request.url).origin)]);

  if (!allowedOrigins.has(normalizeOrigin(origin))) {
    throw new Error("Untrusted request origin.");
  }
}
