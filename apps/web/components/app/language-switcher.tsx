"use client";

import { Languages } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import { switchLocaleInPath, type Locale } from "@/lib/i18n";
import { useI18n } from "@/components/providers/i18n-provider";

import { Button } from "@promptforge/ui";

export function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, messages } = useI18n();

  const options: Array<{ value: Locale; label: string }> = [
    { value: "es", label: messages.common.spanish },
    { value: "en", label: messages.common.english }
  ];

  return (
    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-2 py-2">
      <Languages className="ml-1 size-4 text-slate-400" />
      {options.map((option) => (
        <Button
          key={option.value}
          size="sm"
          variant={locale === option.value ? "secondary" : "ghost"}
          onClick={() => router.push(switchLocaleInPath(pathname, option.value))}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
