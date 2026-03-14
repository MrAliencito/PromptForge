import { prisma } from "@/lib/db/prisma";
import { formatLocalizedError, translateFeedbackMessage } from "@/lib/i18n/feedback";
import { getRequestLocale } from "@/lib/i18n/server";

export interface ActionResult<T = void> {
  ok: boolean;
  message: string;
  data?: T;
}

export async function actionSuccess<T>(message: string, data?: T): Promise<ActionResult<T>> {
  const locale = await getRequestLocale();
  return { ok: true, message: translateFeedbackMessage(message, locale), data };
}

export async function actionError(error: unknown): Promise<ActionResult> {
  const locale = await getRequestLocale();
  return {
    ok: false,
    message: formatLocalizedError(error, locale)
  };
}

export async function createActivity(input: {
  workspaceId?: string;
  userId?: string;
  kind: string;
  message: string;
  meta?: Record<string, unknown>;
}) {
  const locale = await getRequestLocale();

  await prisma.activityEvent.create({
    data: {
      workspaceId: input.workspaceId,
      userId: input.userId,
      kind: input.kind,
      message: translateFeedbackMessage(input.message, locale),
      meta: JSON.stringify(input.meta ?? {})
    }
  });
}
