import { PageHeader } from "@/components/app/page-header";
import { getServerI18n } from "@/lib/i18n/server";

import { Badge, Card } from "@promptforge/ui";

export default async function DocsPage() {
  const { messages } = await getServerI18n();

  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <div className="space-y-8">
        <PageHeader
          eyebrow={messages.docsPage.eyebrow}
          title={messages.docsPage.title}
          description={messages.docsPage.description}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {messages.docsPage.sections.map((section) => (
            <Card key={section.title} className="rounded-[32px]">
              <Badge>{messages.docsPage.guideBadge}</Badge>
              <h2 className="mt-5 text-2xl font-semibold text-white">{section.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">{section.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
