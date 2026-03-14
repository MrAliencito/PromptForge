"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { useI18n } from "@/components/providers/i18n-provider";

import { Button } from "@promptforge/ui";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { messages } = useI18n();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Button variant="ghost">{messages.theme.buttonFallback}</Button>;
  }

  const isDark = resolvedTheme !== "light";

  return (
    <Button variant="ghost" onClick={() => setTheme(isDark ? "light" : "dark")}>
      {isDark ? <SunMedium className="mr-2 size-4" /> : <MoonStar className="mr-2 size-4" />}
      {isDark ? messages.theme.light : messages.theme.dark}
    </Button>
  );
}
