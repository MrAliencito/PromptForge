import Link from "next/link";

import { LanguageSwitcher } from "@/components/app/language-switcher";
import { localizePath } from "@/lib/i18n";
import { getServerI18n } from "@/lib/i18n/server";

import { Button } from "@promptforge/ui";

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const { locale, messages } = await getServerI18n();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="glass-grid absolute inset-0 opacity-30" />
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/55 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href={localizePath("/", locale)} className="font-display text-xl font-semibold tracking-[0.2em] text-white">
            PROMPTFORGE
          </Link>
          <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
            <Link href={localizePath("/gallery", locale)} className="transition hover:text-white">
              {messages.marketingHeader.gallery}
            </Link>
            <Link href={localizePath("/docs", locale)} className="transition hover:text-white">
              {messages.marketingHeader.docs}
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link href={localizePath("/login", locale)}>
              <Button variant="ghost">{messages.marketingHeader.login}</Button>
            </Link>
            <Link href={localizePath("/register", locale)}>
              <Button>{messages.marketingHeader.start}</Button>
            </Link>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
