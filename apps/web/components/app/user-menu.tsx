"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { LogOut, Shield, Sparkles, User2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition, useState } from "react";
import { toast } from "sonner";

import { logoutAction } from "@/lib/actions/auth";
import { localizePath } from "@/lib/i18n";
import { initials } from "@/lib/utils";
import { useI18n } from "@/components/providers/i18n-provider";

import { Button, cn } from "@promptforge/ui";

interface UserMenuProps {
  name: string;
  email: string;
  role: "USER" | "ADMIN";
}

export function UserMenu({ name, email, role }: UserMenuProps) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const { locale, messages } = useI18n();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button className="flex items-center gap-3 rounded-full border border-white/10 bg-white/6 px-2 py-2 pr-4 text-left transition hover:bg-white/10">
          <span className="flex size-10 items-center justify-center rounded-full bg-cyan-400/15 text-sm font-semibold text-cyan-100">
            {initials(name)}
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-medium text-white">{name}</span>
            <span className="block text-xs text-slate-400">{email}</span>
          </span>
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={10}
          className="z-50 min-w-60 rounded-[24px] border border-white/10 bg-slate-950/95 p-2 shadow-2xl backdrop-blur-xl"
        >
          <DropdownMenu.Label className="px-3 py-2 text-xs uppercase tracking-[0.2em] text-slate-500">
            {messages.userMenu.label}
          </DropdownMenu.Label>
          <DropdownMenu.Item asChild>
            <Link href={localizePath("/settings", locale)} className={menuItemClassName}>
              <User2 className="size-4" />
              {messages.userMenu.settings}
            </Link>
          </DropdownMenu.Item>
          <DropdownMenu.Item asChild>
            <Link href={localizePath("/playground", locale)} className={menuItemClassName}>
              <Sparkles className="size-4" />
              {messages.userMenu.playground}
            </Link>
          </DropdownMenu.Item>
          {role === "ADMIN" ? (
            <DropdownMenu.Item asChild>
              <Link href={localizePath("/admin", locale)} className={menuItemClassName}>
                <Shield className="size-4" />
                {messages.userMenu.admin}
              </Link>
            </DropdownMenu.Item>
          ) : null}
          <DropdownMenu.Separator className="my-2 h-px bg-white/10" />
          <DropdownMenu.Item asChild>
            <Button
              variant="ghost"
              disabled={pending}
              className={cn(menuItemClassName, "w-full justify-start")}
              onClick={() => {
                setPending(true);
                startTransition(async () => {
                  const result = await logoutAction();

                  if (!result.ok) {
                  toast.error(result.message);
                  setPending(false);
                  return;
                }

                  router.push(localizePath("/", locale));
                  router.refresh();
                  toast.success(messages.toasts.signedOut);
                });
              }}
            >
              <LogOut className="size-4" />
              {pending ? messages.userMenu.signingOut : messages.userMenu.signOut}
            </Button>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

const menuItemClassName =
  "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm text-slate-200 outline-none transition hover:bg-white/8 focus:bg-white/8";
