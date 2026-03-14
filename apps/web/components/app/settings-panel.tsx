"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { profileSchema } from "@promptforge/core";
import { KeyRound, MonitorCog, UserRound } from "lucide-react";
import { startTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { updateProfileAction } from "@/lib/actions/auth";
import { useI18n } from "@/components/providers/i18n-provider";

import { Badge, Button, Card, Input, Textarea } from "@promptforge/ui";

import { FormField } from "../forms/form-field";

export function SettingsPanel({
  user,
  sessionMode
}: {
  user: {
    name: string;
    username: string;
    bio: string;
    headline: string;
    email: string;
  };
  sessionMode: "AUTHENTICATED" | "GUEST";
}) {
  const [pending, setPending] = useState(false);
  const { messages } = useI18n();
  const form = useForm<z.input<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      username: user.username,
      bio: user.bio,
      headline: user.headline
    }
  });

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.04fr_0.96fr]">
        <Card className="rounded-[32px]">
          <div className="mb-6 flex items-center gap-3">
            <UserRound className="size-5 text-cyan-200" />
            <div>
              <h2 className="text-2xl font-semibold text-white">{messages.settings.profileTitle}</h2>
              <p className="text-sm text-slate-400">{messages.settings.profileDescription}</p>
            </div>
          </div>
          <form
            className="grid gap-4 md:grid-cols-2"
            onSubmit={form.handleSubmit((values) => {
              setPending(true);
              startTransition(async () => {
                const result = await updateProfileAction(values);
                setPending(false);

                if (!result.ok) {
                  toast.error(result.message);
                  return;
                }

                toast.success(result.message);
                window.location.reload();
              });
            })}
          >
            <FormField label={messages.settings.name}>
              <Input {...form.register("name")} />
            </FormField>
            <FormField label={messages.settings.username}>
              <Input {...form.register("username")} />
            </FormField>
            <div className="md:col-span-2">
              <FormField label={messages.settings.headline}>
                <Input {...form.register("headline")} placeholder={messages.settings.headlinePlaceholder} />
              </FormField>
            </div>
            <div className="md:col-span-2">
              <FormField label={messages.settings.bio}>
                <Textarea {...form.register("bio")} placeholder={messages.settings.bioPlaceholder} />
              </FormField>
            </div>
            <div className="md:col-span-2 flex items-center justify-between gap-4">
              <div className="text-sm text-slate-400">{user.email}</div>
              <Button disabled={pending}>{pending ? messages.settings.updating : messages.settings.update}</Button>
            </div>
          </form>
        </Card>
        <div className="space-y-6">
          <Card className="rounded-[32px]">
            <div className="mb-5 flex items-center gap-3">
              <MonitorCog className="size-5 text-cyan-200" />
              <h2 className="text-2xl font-semibold text-white">{messages.settings.localSetupTitle}</h2>
            </div>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                {messages.settings.localSetupMock}
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4">
                {messages.settings.localSetupProviders}
              </div>
            </div>
          </Card>
          <Card className="rounded-[32px]">
            <div className="mb-5 flex items-center gap-3">
              <KeyRound className="size-5 text-cyan-200" />
              <h2 className="text-2xl font-semibold text-white">{messages.settings.productivityTitle}</h2>
            </div>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-center justify-between rounded-[24px] border border-white/10 bg-white/[0.03] px-4 py-3">
                <span>{messages.settings.commandPalette}</span>
                <Badge>Ctrl/Cmd + K</Badge>
              </div>
              <div className="flex items-center justify-between rounded-[24px] border border-white/10 bg-white/[0.03] px-4 py-3">
                <span>{messages.settings.sessionMode}</span>
                <Badge>{sessionMode === "GUEST" ? messages.common.guest : messages.common.authenticated}</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
