import Link from "next/link";

import { localizePath } from "@/lib/i18n";
import { getServerI18n } from "@/lib/i18n/server";

import { Button, Card } from "@promptforge/ui";

export default async function NotFound() {
  const { locale, messages } = await getServerI18n();

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl items-center px-6 py-20">
      <Card className="w-full rounded-[40px] text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">404</p>
        <h1 className="mt-6 text-5xl font-semibold text-white">{messages.notFound.title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
          {messages.notFound.description}
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href={localizePath("/", locale)}>
            <Button variant="secondary">{messages.common.backToLanding}</Button>
          </Link>
          <Link href={localizePath("/dashboard", locale)}>
            <Button>{messages.common.openDashboard}</Button>
          </Link>
        </div>
      </Card>
    </main>
  );
}
