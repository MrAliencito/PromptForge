"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command, CornerDownLeft, Search } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useEffect, useState } from "react";

import { localizePath } from "@/lib/i18n";
import { useI18n } from "@/components/providers/i18n-provider";

import { Input, Kbd } from "@promptforge/ui";

interface SearchItem {
  id: string;
  type: string;
  title: string;
  href: string;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchItem[]>([]);
  const deferredQuery = useDeferredValue(query);
  const { locale, messages } = useI18n();

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (!open || !deferredQuery.trim()) {
      setItems([]);
      return;
    }

    const controller = new AbortController();
    fetch(`/api/search?q=${encodeURIComponent(deferredQuery)}`, { signal: controller.signal })
      .then((response) => response.json())
      .then((payload) => setItems(payload.items ?? []))
      .catch(() => setItems([]));

    return () => controller.abort();
  }, [deferredQuery, open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex h-11 min-w-64 items-center gap-3 rounded-full border border-white/10 bg-white/6 px-4 text-sm text-slate-400 transition hover:bg-white/10 hover:text-white"
      >
        <Search className="size-4" />
        {messages.commandPalette.button}
        <span className="ml-auto hidden items-center gap-1 sm:flex">
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </span>
      </button>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-md" />
          <Dialog.Content className="fixed left-1/2 top-[18%] z-50 w-[min(90vw,720px)] -translate-x-1/2 rounded-[32px] border border-white/10 bg-slate-950/95 p-5 shadow-2xl">
            <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-slate-500">
              <Command className="size-4" />
              {messages.commandPalette.title}
            </div>
            <Input
              autoFocus
              placeholder={messages.commandPalette.placeholder}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <div className="mt-4 max-h-[420px] space-y-2 overflow-y-auto pr-1 scrollbar-thin">
              {items.length === 0 ? (
                <div className="rounded-[24px] border border-dashed border-white/10 px-4 py-12 text-center text-sm text-slate-400">
                  {messages.commandPalette.empty}
                </div>
              ) : (
                items.map((item) => (
                  <Link
                    key={item.id}
                    href={localizePath(item.href, locale)}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-[24px] border border-white/8 bg-white/[0.03] px-4 py-4 transition hover:bg-white/[0.08]"
                  >
                    <div>
                      <div className="text-sm font-medium text-white">{item.title}</div>
                      <div className="text-xs uppercase tracking-[0.2em] text-slate-500">{item.type}</div>
                    </div>
                    <CornerDownLeft className="size-4 text-slate-500" />
                  </Link>
                ))
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
