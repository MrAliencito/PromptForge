"use client";

import { FolderPlus, Layers3 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition, useState } from "react";
import { toast } from "sonner";

import { createCollectionAction, createProjectAction } from "@/lib/actions/prompts";
import { localizePath } from "@/lib/i18n";
import { useI18n } from "@/components/providers/i18n-provider";

import { Badge, Button, Card, Input, Textarea } from "@promptforge/ui";

import { FormField } from "@/components/forms/form-field";

interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  color: string;
  icon: string;
  prompts: Array<{ id: string }>;
  collections: Array<{ id: string }>;
}

export function ProjectsBoard({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const { locale, messages, t } = useI18n();
  const [projectPending, setProjectPending] = useState(false);
  const [collectionPending, setCollectionPending] = useState(false);
  const [project, setProject] = useState({
    name: "",
    description: "",
    color: "cyan",
    icon: "sparkles"
  });
  const [collection, setCollection] = useState({
    name: "",
    description: "",
    icon: "grid-2x2",
    projectId: ""
  });

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <FolderPlus className="size-5 text-cyan-200" />
            <div>
              <h2 className="text-2xl font-semibold text-white">{messages.projects.createProjectTitle}</h2>
              <p className="text-sm text-slate-400">{messages.projects.createProjectDescription}</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <FormField label={messages.projects.projectName}>
              <Input
                value={project.name}
                onChange={(event) => setProject((current) => ({ ...current, name: event.target.value }))}
                placeholder={messages.projects.projectNamePlaceholder}
              />
            </FormField>
            <FormField label={messages.projects.accentColor}>
              <Input
                value={project.color}
                onChange={(event) => setProject((current) => ({ ...current, color: event.target.value }))}
                placeholder={messages.projects.accentPlaceholder}
              />
            </FormField>
            <div className="md:col-span-2">
              <FormField label={messages.projects.projectDescription}>
                <Textarea
                  value={project.description}
                  onChange={(event) => setProject((current) => ({ ...current, description: event.target.value }))}
                  placeholder={messages.projects.projectDescriptionPlaceholder}
                />
              </FormField>
            </div>
          </div>
          <div className="mt-5">
            <Button
              disabled={projectPending}
              onClick={() => {
                setProjectPending(true);
                startTransition(async () => {
                  const result = await createProjectAction(project);
                  setProjectPending(false);

                  if (!result.ok) {
                    toast.error(result.message);
                    return;
                  }

                  toast.success(result.message);
                  setProject({ name: "", description: "", color: "cyan", icon: "sparkles" });
                  router.refresh();
                });
              }}
            >
              {projectPending ? messages.projects.creatingProject : messages.projects.createProject}
            </Button>
          </div>
        </Card>
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <Layers3 className="size-5 text-cyan-200" />
            <div>
              <h2 className="text-2xl font-semibold text-white">{messages.projects.createCollectionTitle}</h2>
              <p className="text-sm text-slate-400">{messages.projects.createCollectionDescription}</p>
            </div>
          </div>
          <div className="space-y-4">
            <FormField label={messages.projects.collectionName}>
              <Input
                value={collection.name}
                onChange={(event) => setCollection((current) => ({ ...current, name: event.target.value }))}
                placeholder={messages.projects.collectionNamePlaceholder}
              />
            </FormField>
            <FormField label={messages.projects.collectionDescription}>
              <Textarea
                value={collection.description}
                onChange={(event) => setCollection((current) => ({ ...current, description: event.target.value }))}
                placeholder={messages.projects.collectionDescriptionPlaceholder}
              />
            </FormField>
            <FormField label={messages.projects.projectSelect}>
              <select
                className="h-11 w-full rounded-2xl border border-white/12 bg-slate-950/40 px-4 text-sm text-white"
                value={collection.projectId}
                onChange={(event) => setCollection((current) => ({ ...current, projectId: event.target.value }))}
              >
                <option value="">{messages.projects.noProjectOption}</option>
                {projects.map((projectItem) => (
                  <option key={projectItem.id} value={projectItem.id}>
                    {projectItem.name}
                  </option>
                ))}
              </select>
            </FormField>
            <Button
              variant="secondary"
              disabled={collectionPending}
              onClick={() => {
                setCollectionPending(true);
                startTransition(async () => {
                  const result = await createCollectionAction(collection);
                  setCollectionPending(false);

                  if (!result.ok) {
                    toast.error(result.message);
                    return;
                  }

                  toast.success(result.message);
                  setCollection({ name: "", description: "", icon: "grid-2x2", projectId: "" });
                  router.refresh();
                });
              }}
            >
              {collectionPending ? messages.projects.creatingCollection : messages.projects.createCollection}
            </Button>
          </div>
        </Card>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((item) => (
          <Link key={item.id} href={localizePath(`/projects/${item.id}`, locale)}>
            <Card className="h-full rounded-[32px] transition hover:-translate-y-1 hover:bg-white/[0.08]">
              <Badge>{item.color}</Badge>
              <h3 className="mt-5 text-2xl font-semibold text-white">{item.name}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              <div className="mt-6 flex items-center gap-4 text-sm text-slate-400">
                <span>{t("projects.promptsCount", { count: item.prompts.length })}</span>
                <span>{t("projects.collectionsCount", { count: item.collections.length })}</span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
