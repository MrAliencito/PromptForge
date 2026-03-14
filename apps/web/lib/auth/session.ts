import crypto from "node:crypto";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { prisma } from "@/lib/db/prisma";
import { env } from "@/lib/env";
import { localizePath } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/i18n/server";

const SESSION_COOKIE = "promptforge.session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 14;

export function hashToken(token: string) {
  return crypto.createHmac("sha256", env.SESSION_SECRET).update(token).digest("hex");
}

export async function createSession(userId: string, mode: "AUTHENTICATED" | "GUEST" = "AUTHENTICATED", readOnly = false) {
  const token = crypto.randomBytes(24).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE * 1000);

  await prisma.session.create({
    data: {
      userId,
      tokenHash: hashToken(token),
      expiresAt,
      mode,
      readOnly
    }
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    path: "/",
    priority: "high",
    secure: env.NODE_ENV === "production",
    expires: expiresAt
  });
}

export async function destroySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    await prisma.session.deleteMany({
      where: {
        tokenHash: hashToken(token)
      }
    });
  }

  cookieStore.delete(SESSION_COOKIE);
}

export async function getCurrentSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  const session = await prisma.session.findUnique({
    where: {
      tokenHash: hashToken(token)
    },
    include: {
      user: {
        include: {
          ownedWorkspaces: true,
          memberships: {
            include: {
              workspace: true
            }
          }
        }
      }
    }
  });

  if (!session) {
    cookieStore.delete(SESSION_COOKIE);
    return null;
  }

  if (session.expiresAt.getTime() < Date.now()) {
    await prisma.session.delete({
      where: {
        id: session.id
      }
    });
    cookieStore.delete(SESSION_COOKIE);
    return null;
  }

  return session;
}

export async function getCurrentUserContext() {
  const session = await getCurrentSession();

  if (!session) {
    return null;
  }

  const workspace = session.user.ownedWorkspaces[0] ?? session.user.memberships[0]?.workspace ?? null;

  return {
    session,
    user: session.user,
    workspace
  };
}

export async function requireUserContext() {
  const context = await getCurrentUserContext();

  if (!context) {
    redirect(localizePath("/login", await getRequestLocale()));
  }

  return context;
}

export async function requireMutableUserContext() {
  const context = await requireUserContext();

  if (context.session.readOnly) {
    throw new Error("Guest demo mode is read-only. Sign in or register to save changes.");
  }

  return context;
}

export function buildPasswordResetToken() {
  const raw = crypto.randomBytes(24).toString("hex");
  return {
    raw,
    hash: hashToken(raw)
  };
}
