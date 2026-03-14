"use server";

import { UserRole } from "@prisma/client";
import { revalidatePath } from "next/cache";

import { requireUserContext } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";

import { actionError, actionSuccess } from "./shared";

async function requireAdmin() {
  const context = await requireUserContext();

  if (context.user.role !== UserRole.ADMIN) {
    throw new Error("Admin access required.");
  }

  return context;
}

export async function moderatePromptAction(promptId: string, hidden: boolean) {
  try {
    await requireAdmin();

    await prisma.prompt.update({
      where: { id: promptId },
      data: {
        isHidden: hidden
      }
    });

    revalidatePath("/admin");
    revalidatePath("/gallery");
    return actionSuccess(hidden ? "Prompt hidden from public surfaces." : "Prompt restored.");
  } catch (error) {
    return actionError(error);
  }
}

export async function resolveReportAction(reportId: string) {
  try {
    await requireAdmin();
    await prisma.report.update({
      where: {
        id: reportId
      },
      data: {
        resolvedAt: new Date()
      }
    });

    revalidatePath("/admin");
    return actionSuccess("Report resolved.");
  } catch (error) {
    return actionError(error);
  }
}

export async function setUserRoleAction(userId: string, role: "USER" | "ADMIN") {
  try {
    await requireAdmin();
    await prisma.user.update({
      where: { id: userId },
      data: { role: UserRole[role] }
    });

    revalidatePath("/admin");
    return actionSuccess("User role updated.");
  } catch (error) {
    return actionError(error);
  }
}
