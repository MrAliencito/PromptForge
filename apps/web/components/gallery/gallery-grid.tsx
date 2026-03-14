"use client";

import Link from "next/link";

import { CopyButton } from "@/components/ui/copy-button";
import { localizePath } from "@/lib/i18n";
import { useI18n } from "@/components/providers/i18n-provider";

import { Badge, Card } from "@promptforge/ui";

export function GalleryGrid({
  items,
  baseUrl
}: {
  items: Array<{
    slug: string;
    title: string;
    summary: string;
    provider: string;
    model: string;
    views: number;
    createdBy: { name: string };
  }>;
  baseUrl: string;
}) {
  const { locale, messages, t } = useI18n();

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <Card key={item.slug} className="rounded-[32px]">
          <div className="flex items-center gap-2">
            <Badge>{item.provider}</Badge>
            <Badge>{item.model}</Badge>
          </div>
          <Link href={localizePath(`/share/${item.slug}`, locale)} className="mt-5 block text-2xl font-semibold text-white transition hover:text-cyan-100">
            {item.title}
          </Link>
          <p className="mt-3 text-sm leading-7 text-slate-300">{item.summary}</p>
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="text-sm text-slate-400">{t("gallery.byAuthor", { name: item.createdBy.name, views: item.views })}</div>
            <CopyButton value={`${baseUrl}${localizePath(`/share/${item.slug}`, locale)}`} label={messages.gallery.copyLink} variant="secondary" />
          </div>
        </Card>
      ))}
    </div>
  );
}
