import { PageHeader } from "@/components/app/page-header";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { env } from "@/lib/env";
import { getServerI18n } from "@/lib/i18n/server";
import { getPublicGallerySnapshots } from "@/lib/queries/prompts";

export default async function GalleryPage() {
  const items = await getPublicGallerySnapshots();
  const { messages } = await getServerI18n();

  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <div className="space-y-8">
        <PageHeader
          eyebrow={messages.galleryPage.eyebrow}
          title={messages.galleryPage.title}
          description={messages.galleryPage.description}
        />
        <GalleryGrid
          items={items.map((item) => ({
            slug: item.slug,
            title: item.title,
            summary: item.summary,
            provider: item.provider,
            model: item.model,
            views: item.views,
            createdBy: { name: item.createdBy.name }
          }))}
          baseUrl={env.APP_URL}
        />
      </div>
    </main>
  );
}
