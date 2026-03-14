import { notFound } from "next/navigation";

import { AdminPanel } from "@/components/admin/admin-panel";
import { PageHeader } from "@/components/app/page-header";
import { requireUserContext } from "@/lib/auth/session";
import { getServerI18n } from "@/lib/i18n/server";
import { getAdminOverview } from "@/lib/queries/admin";

export default async function AdminPage() {
  const { user } = await requireUserContext();
  const { messages } = await getServerI18n();

  if (user.role !== "ADMIN") {
    notFound();
  }

  const overview = await getAdminOverview();

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={messages.adminPage.eyebrow}
        title={messages.adminPage.title}
        description={messages.adminPage.description}
      />
      <AdminPanel overview={overview} />
    </div>
  );
}
