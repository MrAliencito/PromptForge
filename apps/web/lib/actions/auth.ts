"use server";

import { forgotPasswordSchema, loginSchema, profileSchema, registerSchema, resetPasswordSchema } from "@promptforge/core";
import { MembershipRole } from "@prisma/client";
import { revalidatePath } from "next/cache";

import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { buildPasswordResetToken, createSession, destroySession, hashToken, requireMutableUserContext } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { env } from "@/lib/env";
import { buildCurrentRequestRateLimitKey } from "@/lib/request-context";
import { assertRateLimit } from "@/lib/rate-limit";
import { slugify } from "@promptforge/core";

import { actionError, actionSuccess, createActivity } from "./shared";

export async function registerAction(rawInput: unknown) {
  try {
    const input = registerSchema.parse(rawInput);
    assertRateLimit(await buildCurrentRequestRateLimitKey("register", input.email), 5, 60_000);

    const existing = await prisma.user.findFirst({
      where: {
        OR: [{ email: input.email }, { username: input.username }]
      }
    });

    if (existing) {
      throw new Error("An account with this email or username already exists.");
    }

    const passwordHash = await hashPassword(input.password);

    const user = await prisma.user.create({
      data: {
        name: input.name,
        username: input.username,
        email: input.email,
        passwordHash
      }
    });

    const workspace = await prisma.workspace.create({
      data: {
        name: `${input.name}'s Forge`,
        slug: `${slugify(input.username)}-${Math.random().toString(36).slice(2, 6)}`,
        description: "A personal workspace to shape, compare and evaluate prompts.",
        accent: "cyan",
        ownerId: user.id,
        memberships: {
          create: {
            userId: user.id,
            role: MembershipRole.OWNER
          }
        }
      }
    });

    await createActivity({
      workspaceId: workspace.id,
      userId: user.id,
      kind: "user.joined",
      message: `${input.name} created a new workspace.`,
      meta: { workspaceId: workspace.id }
    });

    await createSession(user.id);
    revalidatePath("/");
    return actionSuccess("Welcome to PromptForge.");
  } catch (error) {
    return actionError(error);
  }
}

export async function loginAction(rawInput: unknown) {
  try {
    const input = loginSchema.parse(rawInput);
    assertRateLimit(await buildCurrentRequestRateLimitKey("login", input.email), 10, 60_000);

    const user = await prisma.user.findUnique({
      where: { email: input.email }
    });

    if (!user?.passwordHash) {
      throw new Error("Invalid credentials.");
    }

    const valid = await verifyPassword(input.password, user.passwordHash);

    if (!valid) {
      throw new Error("Invalid credentials.");
    }

    await createSession(user.id);
    return actionSuccess("Signed in.");
  } catch (error) {
    return actionError(error);
  }
}

export async function loginGuestAction() {
  try {
    assertRateLimit(await buildCurrentRequestRateLimitKey("guest-login"), 8, 60_000);

    const demoUser = await prisma.user.findUnique({
      where: {
        email: "demo@promptforge.dev"
      }
    });

    if (!demoUser) {
      throw new Error("Demo user not found. Run the seed script first.");
    }

    await createSession(demoUser.id, "GUEST", true);
    return actionSuccess("Demo mode enabled.");
  } catch (error) {
    return actionError(error);
  }
}

export async function logoutAction() {
  await destroySession();
  return actionSuccess("Signed out.");
}

export async function requestPasswordResetAction(rawInput: unknown) {
  try {
    const input = forgotPasswordSchema.parse(rawInput);
    assertRateLimit(await buildCurrentRequestRateLimitKey("password-reset-request", input.email), 5, 60_000);

    const user = await prisma.user.findUnique({
      where: {
        email: input.email
      }
    });

    if (!user) {
      return actionSuccess("If the account exists, a reset link is ready.");
    }

    const token = buildPasswordResetToken();

    await prisma.$transaction([
      prisma.passwordResetToken.deleteMany({
        where: {
          userId: user.id,
          usedAt: null
        }
      }),
      prisma.passwordResetToken.create({
        data: {
          tokenHash: token.hash,
          userId: user.id,
          expiresAt: new Date(Date.now() + 1000 * 60 * 30)
        }
      })
    ]);

    return actionSuccess(
      env.NODE_ENV === "production" ? "If the account exists, password reset instructions have been queued." : "Reset link generated.",
      env.NODE_ENV === "production"
        ? undefined
        : {
            previewUrl: `${env.APP_URL}/reset-password?token=${token.raw}`
          }
    );
  } catch (error) {
    return actionError(error);
  }
}

export async function resetPasswordAction(rawInput: unknown) {
  try {
    const input = resetPasswordSchema.parse(rawInput);
    assertRateLimit(await buildCurrentRequestRateLimitKey("password-reset-submit"), 8, 60_000);
    const tokenDigest = await prisma.passwordResetToken.findFirst({
      where: {
        tokenHash: hashToken(input.token),
        usedAt: null
      },
      include: {
        user: true
      }
    });

    if (!tokenDigest || tokenDigest.expiresAt.getTime() < Date.now()) {
      throw new Error("This reset link is invalid or has expired.");
    }

    await prisma.$transaction([
      prisma.user.update({
        where: {
          id: tokenDigest.userId
        },
        data: {
          passwordHash: await hashPassword(input.password)
        }
      }),
      prisma.passwordResetToken.update({
        where: {
          id: tokenDigest.id
        },
        data: {
          usedAt: new Date()
        }
      }),
      prisma.passwordResetToken.updateMany({
        where: {
          userId: tokenDigest.userId,
          usedAt: null
        },
        data: {
          usedAt: new Date()
        }
      }),
      prisma.session.deleteMany({
        where: {
          userId: tokenDigest.userId
        }
      })
    ]);

    return actionSuccess("Password updated.");
  } catch (error) {
    return actionError(error);
  }
}

export async function updateProfileAction(rawInput: unknown) {
  try {
    const { user, workspace } = await requireMutableUserContext();
    const input = profileSchema.parse(rawInput);
    assertRateLimit(await buildCurrentRequestRateLimitKey("profile-update", user.id), 10, 60_000);

    const duplicate = await prisma.user.findFirst({
      where: {
        username: input.username,
        NOT: {
          id: user.id
        }
      }
    });

    if (duplicate) {
      throw new Error("That username is already taken.");
    }

    await prisma.user.update({
      where: {
        id: user.id
      },
      data: {
        name: input.name,
        username: input.username,
        bio: input.bio,
        headline: input.headline,
        completedOnboarding: true
      }
    });

    await createActivity({
      workspaceId: workspace?.id,
      userId: user.id,
      kind: "profile.updated",
      message: `${input.name} updated their profile.`
    });

    revalidatePath("/settings");
    revalidatePath("/dashboard");
    return actionSuccess("Profile updated.");
  } catch (error) {
    return actionError(error);
  }
}
