"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { useI18n } from "@/components/providers/i18n-provider";

import { Button } from "@promptforge/ui";

export function CopyButton({ value, label, variant = "ghost" }: { value: string; label?: string; variant?: "ghost" | "secondary" | "primary" }) {
  const [copied, setCopied] = useState(false);
  const { messages } = useI18n();

  return (
    <Button
      variant={variant}
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        toast.success(messages.toasts.copiedToClipboard);
        setTimeout(() => setCopied(false), 1200);
      }}
    >
      {copied ? <Check className="mr-2 size-4" /> : <Copy className="mr-2 size-4" />}
      {copied ? messages.common.copied : (label ?? messages.common.copy)}
    </Button>
  );
}
