import type { Metadata } from "next";

import { CopyButton } from "@/components/ui/copy-button";
import { env } from "@/lib/env";
import { prisma } from "@/lib/db/prisma";
import { localizePath } from "@/lib/i18n";
import { getServerI18n } from "@/lib/i18n/server";
import { getShareSnapshot } from "@/lib/queries/prompts";

import { Badge, Card } from "@promptforge/ui";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const snapshot = await getShareSnapshot((await params).slug);

  return {
    title: snapshot.title,
    description: snapshot.summary,
    openGraph: {
      title: snapshot.title,
      description: snapshot.summary
    },
    twitter: {
      card: "summary_large_image",
      title: snapshot.title,
      description: snapshot.summary
    }
  };
}

export default async function SharePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { locale, messages } = await getServerI18n();
  const snapshot = await getShareSnapshot(slug);

  await prisma.shareSnapshot.update({
    where: { slug },
    data: {
      views: {
        increment: 1
      }
    }
  });

  return (
    <main className="mx-auto max-w-5xl px-6 py-20">
      <div className="space-y-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{snapshot.provider}</Badge>
          <Badge>{snapshot.model}</Badge>
          <Badge>
            {snapshot.views + 1} {messages.common.views}
          </Badge>
        </div>
        <div>
          <h1 className="text-5xl font-semibold text-white">{snapshot.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{snapshot.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CopyButton value={`${env.APP_URL}${localizePath(`/share/${snapshot.slug}`, locale)}`} label={messages.sharePage.copyShareLink} variant="secondary" />
            <CopyButton value={snapshot.prompt.userPrompt} label={messages.sharePage.copyPrompt} variant="secondary" />
          </div>
        </div>
        <Card className="rounded-[32px]">
          <div className="grid gap-6 xl:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{messages.sharePage.systemPrompt}</p>
              <pre className="mt-4 whitespace-pre-wrap rounded-[24px] border border-white/10 bg-slate-950/50 p-5 font-mono text-sm leading-7 text-slate-200">
                {snapshot.prompt.systemPrompt}
              </pre>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{messages.sharePage.userPrompt}</p>
              <pre className="mt-4 whitespace-pre-wrap rounded-[24px] border border-white/10 bg-slate-950/50 p-5 font-mono text-sm leading-7 text-slate-200">
                {snapshot.prompt.userPrompt}
              </pre>
            </div>
          </div>
          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">{messages.sharePage.snapshotExcerpt}</p>
            <pre className="mt-4 whitespace-pre-wrap rounded-[24px] border border-cyan-300/20 bg-cyan-400/10 p-5 font-mono text-sm leading-7 text-cyan-50">
              {snapshot.excerpt}
            </pre>
          </div>
        </Card>
      </div>
    </main>
  );
}
