import { PageHeader } from "@/components/app/page-header";
import { ProjectsBoard } from "@/components/app/projects-board";
import { requireUserContext } from "@/lib/auth/session";
import { getServerI18n } from "@/lib/i18n/server";
import { listProjects } from "@/lib/queries/workspace";

export default async function ProjectsPage() {
  const { workspace } = await requireUserContext();
  const { messages } = await getServerI18n();

  if (!workspace) {
    return <div className="text-sm text-slate-400">{messages.common.noWorkspace}</div>;
  }

  const projects = await listProjects(workspace.id);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={messages.projects.eyebrow}
        title={messages.projects.title}
        description={messages.projects.description}
      />
      <ProjectsBoard projects={projects} />
    </div>
  );
}
