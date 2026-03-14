"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema, loginSchema, registerSchema, resetPasswordSchema } from "@promptforge/core";
import { ArrowRight, LockKeyhole, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { loginAction, registerAction, requestPasswordResetAction, resetPasswordAction } from "@/lib/actions/auth";
import { translateValidationMessage } from "@/lib/i18n/feedback";
import { localizePath } from "@/lib/i18n";
import { useI18n } from "@/components/providers/i18n-provider";

import { Badge, Button, Card, Input } from "@promptforge/ui";

import { DemoAccessButton } from "./demo-access-button";
import { FormField } from "./form-field";

function AuthCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  const { messages } = useI18n();

  return (
    <Card className="w-full max-w-xl rounded-[36px] border-white/12 bg-slate-950/75 p-8 md:p-10">
      <Badge>{messages.auth.badge}</Badge>
      <h1 className="mt-6 text-4xl font-semibold text-white">{title}</h1>
      <p className="mt-3 max-w-lg text-sm leading-7 text-slate-300">{description}</p>
      <div className="mt-8">{children}</div>
    </Card>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const { locale, messages } = useI18n();
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "demo@promptforge.dev",
      password: "PromptForge123!"
    }
  });

  return (
    <AuthCard
      title={messages.auth.login.title}
      description={messages.auth.login.description}
    >
      <form
        className="space-y-5"
        onSubmit={form.handleSubmit((values) => {
          setPending(true);
          startTransition(async () => {
            const result = await loginAction(values);

            if (!result.ok) {
              toast.error(result.message);
              setPending(false);
              return;
            }

            toast.success(result.message);
            router.push(localizePath("/dashboard", locale));
            router.refresh();
          });
        })}
      >
        <FormField label={messages.auth.login.email}>
          <Input {...form.register("email")} placeholder={messages.auth.login.emailPlaceholder} />
          <p className="text-xs text-rose-300">{translateValidationMessage(form.formState.errors.email?.message, locale)}</p>
        </FormField>
        <FormField label={messages.auth.login.password}>
          <Input {...form.register("password")} type="password" placeholder={messages.auth.login.passwordPlaceholder} />
          <p className="text-xs text-rose-300">{translateValidationMessage(form.formState.errors.password?.message, locale)}</p>
        </FormField>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Button className="flex-1" type="submit" disabled={pending}>
            {pending ? messages.auth.login.submitting : messages.auth.login.submit}
            <ArrowRight className="ml-2 size-4" />
          </Button>
          <DemoAccessButton className="flex-1" />
        </div>
      </form>
      <div className="mt-6 flex flex-col justify-between gap-3 text-sm text-slate-400 sm:flex-row">
        <Link href={localizePath("/forgot-password", locale)} className="transition hover:text-white">
          {messages.auth.login.forgotPassword}
        </Link>
        <Link href={localizePath("/register", locale)} className="transition hover:text-white">
          {messages.auth.login.register}
        </Link>
      </div>
    </AuthCard>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const { locale, messages } = useI18n();
  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: ""
    }
  });

  return (
    <AuthCard
      title={messages.auth.register.title}
      description={messages.auth.register.description}
    >
      <form
        className="grid gap-5 md:grid-cols-2"
        onSubmit={form.handleSubmit((values) => {
          setPending(true);
          startTransition(async () => {
            const result = await registerAction(values);

            if (!result.ok) {
              toast.error(result.message);
              setPending(false);
              return;
            }

            toast.success(result.message);
            router.push(localizePath("/dashboard", locale));
            router.refresh();
          });
        })}
      >
        <FormField label={messages.auth.register.name}>
          <Input {...form.register("name")} placeholder={messages.auth.register.namePlaceholder} />
          <p className="text-xs text-rose-300">{translateValidationMessage(form.formState.errors.name?.message, locale)}</p>
        </FormField>
        <FormField label={messages.auth.register.username} hint={messages.auth.register.usernameHint}>
          <Input {...form.register("username")} placeholder={messages.auth.register.usernamePlaceholder} />
          <p className="text-xs text-rose-300">{translateValidationMessage(form.formState.errors.username?.message, locale)}</p>
        </FormField>
        <FormField label={messages.auth.register.email}>
          <Input {...form.register("email")} placeholder={messages.auth.register.emailPlaceholder} />
          <p className="text-xs text-rose-300">{translateValidationMessage(form.formState.errors.email?.message, locale)}</p>
        </FormField>
        <FormField label={messages.auth.register.password}>
          <Input {...form.register("password")} type="password" placeholder={messages.auth.register.passwordPlaceholder} />
          <p className="text-xs text-rose-300">{translateValidationMessage(form.formState.errors.password?.message, locale)}</p>
        </FormField>
        <div className="md:col-span-2 flex flex-col gap-3 pt-2 sm:flex-row">
          <Button type="submit" disabled={pending} className="flex-1">
            {pending ? messages.auth.register.submitting : messages.auth.register.submit}
            <Sparkles className="ml-2 size-4" />
          </Button>
          <Link href={localizePath("/login", locale)} className="flex-1">
            <Button type="button" variant="secondary" className="w-full">
              {messages.auth.register.hasAccount}
            </Button>
          </Link>
        </div>
      </form>
    </AuthCard>
  );
}

export function ForgotPasswordForm() {
  const [pending, setPending] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { locale, messages } = useI18n();
  const form = useForm<z.infer<typeof forgotPasswordSchema>>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "demo@promptforge.dev"
    }
  });

  return (
    <AuthCard
      title={messages.auth.forgotPassword.title}
      description={messages.auth.forgotPassword.description}
    >
      <form
        className="space-y-5"
        onSubmit={form.handleSubmit((values) => {
          setPending(true);
          startTransition(async () => {
            const result = await requestPasswordResetAction(values);
            setPending(false);

            if (!result.ok) {
              toast.error(result.message);
              return;
            }

            setPreviewUrl((result.data as { previewUrl?: string } | undefined)?.previewUrl ?? null);
            toast.success(result.message);
          });
        })}
      >
        <FormField label={messages.auth.forgotPassword.email}>
          <Input {...form.register("email")} placeholder={messages.auth.forgotPassword.emailPlaceholder} />
          <p className="text-xs text-rose-300">{translateValidationMessage(form.formState.errors.email?.message, locale)}</p>
        </FormField>
        <Button type="submit" disabled={pending}>
          <LockKeyhole className="mr-2 size-4" />
          {pending ? messages.auth.forgotPassword.submitting : messages.auth.forgotPassword.submit}
        </Button>
      </form>
      {previewUrl ? (
        <div className="mt-6 rounded-[24px] border border-cyan-300/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
          {messages.auth.forgotPassword.preview}
          <Link href={localizePath(previewUrl.replace(/^https?:\/\/[^/]+/, ""), locale)} className="mt-2 block break-all underline">
            {previewUrl}
          </Link>
        </div>
      ) : null}
    </AuthCard>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const { locale, messages } = useI18n();
  const form = useForm<z.infer<typeof resetPasswordSchema>>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      token,
      password: ""
    }
  });

  return (
    <AuthCard
      title={messages.auth.resetPassword.title}
      description={messages.auth.resetPassword.description}
    >
      <form
        className="space-y-5"
        onSubmit={form.handleSubmit((values) => {
          setPending(true);
          startTransition(async () => {
            const result = await resetPasswordAction(values);

            if (!result.ok) {
              toast.error(result.message);
              setPending(false);
              return;
            }

            toast.success(result.message);
            router.push(localizePath("/login", locale));
          });
        })}
      >
        <FormField label={messages.auth.resetPassword.password}>
          <Input {...form.register("password")} type="password" placeholder={messages.auth.resetPassword.passwordPlaceholder} />
          <p className="text-xs text-rose-300">{translateValidationMessage(form.formState.errors.password?.message, locale)}</p>
        </FormField>
        <Button type="submit" disabled={pending}>
          {pending ? messages.auth.resetPassword.submitting : messages.auth.resetPassword.submit}
        </Button>
      </form>
    </AuthCard>
  );
}
