import { PageHeader } from "@/components/app/page-header";
import { SettingsPanel } from "@/components/app/settings-panel";
import { requireUserContext } from "@/lib/auth/session";
import { getServerI18n } from "@/lib/i18n/server";

export default async function SettingsPage() {
  const { user, session } = await requireUserContext();
  const { messages } = await getServerI18n();

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={messages.settingsPage.eyebrow}
        title={messages.settingsPage.title}
        description={messages.settingsPage.description}
      />
      <SettingsPanel
        user={{
          name: user.name,
          username: user.username,
          bio: user.bio,
          headline: user.headline,
          email: user.email
        }}
        sessionMode={session.mode}
      />
    </div>
  );
}
