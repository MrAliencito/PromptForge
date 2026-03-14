"use client";

import { Heart } from "lucide-react";
import { startTransition, useOptimistic } from "react";
import { toast } from "sonner";

import { toggleFavoriteAction } from "@/lib/actions/prompts";
import { useI18n } from "@/components/providers/i18n-provider";

import { Button, cn } from "@promptforge/ui";

export function FavoriteButton({ promptId, initial }: { promptId: string; initial: boolean }) {
  const [optimistic, setOptimistic] = useOptimistic(initial, (_current, next: boolean) => next);
  const { messages } = useI18n();

  return (
    <Button
      variant="ghost"
      className={cn(optimistic ? "text-rose-300" : "text-slate-300")}
      onClick={() => {
        setOptimistic(!optimistic);
        startTransition(async () => {
          const result = await toggleFavoriteAction(promptId);

          if (!result.ok) {
            toast.error(result.message);
            setOptimistic(optimistic);
            return;
          }

          toast.success(result.message);
        });
      }}
    >
      <Heart className={cn("mr-2 size-4", optimistic ? "fill-current" : "")} />
      {optimistic ? messages.favoriteButton.active : messages.favoriteButton.idle}
    </Button>
  );
}
