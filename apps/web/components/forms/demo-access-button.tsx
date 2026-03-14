"use client";

import { useRouter } from "next/navigation";
import { startTransition, useState } from "react";
import { toast } from "sonner";

import { loginGuestAction } from "@/lib/actions/auth";
import { localizePath } from "@/lib/i18n";
import { useI18n } from "@/components/providers/i18n-provider";

import { Button } from "@promptforge/ui";

export function DemoAccessButton({ className }: { className?: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const { locale, messages } = useI18n();

  return (
    <Button
      variant="secondary"
      className={className}
      disabled={pending}
      onClick={() => {
        setPending(true);
        startTransition(async () => {
          const result = await loginGuestAction();

          if (!result.ok) {
            toast.error(result.message);
            setPending(false);
            return;
          }

          toast.success(messages.toasts.demoReady);
          router.push(localizePath("/dashboard", locale));
          router.refresh();
        });
      }}
    >
      {pending ? messages.auth.demoAccess.pending : messages.auth.demoAccess.idle}
    </Button>
  );
}
