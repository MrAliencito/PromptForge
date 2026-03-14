"use client";

import {
  BarChart3,
  BookMarked,
  Command,
  FolderKanban,
  GalleryVerticalEnd,
  LayoutDashboard,
  PlaySquare,
  Settings,
  Shield
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { stripLocalePrefix, localizePath } from "@/lib/i18n";
import { useI18n } from "@/components/providers/i18n-provider";

import { Badge, cn } from "@promptforge/ui";

export function SidebarNav({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();
  const normalizedPathname = stripLocalePrefix(pathname);
  const { locale, messages } = useI18n();
  const items = [
    { href: "/dashboard", icon: LayoutDashboard, ...messages.navigation.dashboard },
    { href: "/projects", icon: FolderKanban, ...messages.navigation.projects },
    { href: "/prompts", icon: BookMarked, ...messages.navigation.prompts },
    { href: "/playground", icon: PlaySquare, ...messages.navigation.playground },
    { href: "/datasets", icon: GalleryVerticalEnd, ...messages.navigation.datasets },
    { href: "/runs", icon: BarChart3, ...messages.navigation.runs },
    { href: "/settings", icon: Settings, ...messages.navigation.settings }
  ];

  return (
    <aside className="flex h-full flex-col gap-6 rounded-[32px] border border-white/10 bg-slate-950/60 p-5 shadow-2xl backdrop-blur-xl">
      <div className="px-2">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-100 shadow-glow">
            <Command className="size-5" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold tracking-[0.2em] text-white">PROMPTFORGE</p>
            <p className="text-xs text-slate-400">{messages.common.appTagline}</p>
          </div>
        </div>
      </div>
      <nav className="space-y-2">
        {items.map((item) => {
          const active = normalizedPathname === item.href || normalizedPathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={localizePath(item.href, locale)}
              className={cn(
                "flex items-center gap-3 rounded-[24px] px-4 py-3 transition",
                active ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/6 hover:text-white"
              )}
            >
              <item.icon className="size-4" />
              <div className="flex-1">
                <div className="text-sm font-medium">{item.label}</div>
                <div className="text-xs text-slate-500">{item.description}</div>
              </div>
            </Link>
          );
        })}
      </nav>
      {isAdmin ? (
        <Link href={localizePath("/admin", locale)} className="mt-auto rounded-[24px] border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/6">
          <div className="mb-3 flex items-center justify-between">
            <Badge>{messages.navigation.admin.badge}</Badge>
            <Shield className="size-4 text-cyan-200" />
          </div>
          <div className="text-sm font-medium text-white">{messages.navigation.admin.title}</div>
          <div className="mt-1 text-xs leading-5 text-slate-400">{messages.navigation.admin.description}</div>
        </Link>
      ) : null}
    </aside>
  );
}
